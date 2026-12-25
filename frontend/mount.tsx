/**
 * Rust Admin — host-agnostic mount point for the server tab.
 *
 * Catalyst renders a runtime plugin bundle's tab component with the panel's
 * own ReactDOM (`<TabComponent serverId={...} />`). A self-contained runtime
 * bundle carries its own React copy, so calling hooks directly in the exported
 * component throws "Cannot read properties of null (reading 'useState')":
 * the host renderer sets the hooks dispatcher on its own React internals,
 * never on the plugin's bundled copy.
 *
 * The exported `RustAdminTabMount` therefore uses no hooks at all. The host
 * only renders a plain `<div>`, and once that div is attached the plugin
 * mounts the real `<RustAdminTab />` inside its own React root
 * (`react-dom/client` from the same bundle). Hooks then run under the bundled
 * ReactDOM and the UI works regardless of which React copy the host uses or
 * how it renders plugin tabs. When the host unmounts the tab, the inner root
 * is unmounted as well.
 */
import * as React from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { RustAdminTab } from './components';

interface MountProps {
  serverId: string;
}

interface BoundaryProps {
  children: React.ReactNode;
}

interface BoundaryState {
  error: Error | null;
}

const FALLBACK_STYLE: React.CSSProperties = {
  border: '1px solid rgba(248, 113, 113, 0.4)',
  background: 'rgba(127, 29, 29, 0.25)',
  borderRadius: 8,
  padding: '14px 16px',
  color: '#fca5a5',
  fontSize: 13,
  lineHeight: 1.5,
};

const RETRY_STYLE: React.CSSProperties = {
  marginTop: 10,
  border: '1px solid rgba(248, 113, 113, 0.5)',
  background: 'transparent',
  borderRadius: 6,
  padding: '4px 10px',
  color: 'inherit',
  fontSize: 12,
  cursor: 'pointer',
};

/** Внутренний error boundary: ошибка UI показывается карточкой, а не роняет всю страницу. */
class PluginRootErrorBoundary extends React.Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    try {
      console.error('[rust-admin] UI error:', error, info?.componentStack);
    } catch {
      /* ignore */
    }
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div style={FALLBACK_STYLE} role="alert">
        <div style={{ fontWeight: 600, marginBottom: 4 }}>Не удалось отобразить вкладку Rust Admin</div>
        <div style={{ wordBreak: 'break-word' }}>{String(error.message || error)}</div>
        <button type="button" style={RETRY_STYLE} onClick={() => this.setState({ error: null })}>
          Повторить
        </button>
      </div>
    );
  }
}

/**
 * Компонент, который регистрируется во вкладке Catalyst.
 * Не использует хуки: хост рендерит только пустой контейнер, а всё приложение
 * монтируется в собственный React-root плагина.
 */
export class RustAdminTabMount extends React.Component<MountProps> {
  private container: HTMLDivElement | null = null;
  private root: Root | null = null;
  private didMount = false;

  private attach = (el: HTMLDivElement | null) => {
    this.container = el;
    // На случай StrictMode/повторного подключения ref после размонтирования.
    if (el && this.didMount && !this.root) this.mountRoot();
  };

  componentDidMount() {
    this.didMount = true;
    if (this.container && !this.root) this.mountRoot();
  }

  componentDidUpdate(prevProps: MountProps) {
    if (!this.root) {
      if (this.container) this.mountRoot();
      return;
    }
    if (prevProps.serverId !== this.props.serverId) {
      this.root.render(this.tree());
    }
  }

  componentWillUnmount() {
    this.didMount = false;
    const root = this.root;
    this.root = null;
    if (root) {
      try {
        root.unmount();
      } catch (err) {
        try {
          console.error('[rust-admin] root unmount failed:', err);
        } catch {
          /* ignore */
        }
      }
    }
  }

  private tree() {
    return (
      <PluginRootErrorBoundary>
        <RustAdminTab serverId={this.props.serverId} />
      </PluginRootErrorBoundary>
    );
  }

  private mountRoot() {
    if (!this.container) return;
    const root = createRoot(this.container);
    this.root = root;
    root.render(this.tree());
  }

  render() {
    // display: contents — контейнер не создаёт лишней коробки в разметке панели.
    return <div ref={this.attach} style={{ display: 'contents' }} />;
  }
}
