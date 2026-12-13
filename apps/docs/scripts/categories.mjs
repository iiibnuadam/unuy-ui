// One list, grouped by what the component is for (no UNU / shadcn split).
export const CATEGORIES = {
  'Form & Input': ['button', 'button-group', 'checkbox', 'combobox', 'date-picker', 'date-range-picker', 'calendar', 'range-calendar', 'dynamic-form', 'field', 'file-upload', 'form', 'input', 'input-group', 'input-otp', 'pin-input', 'label', 'list-editor', 'multi-select', 'native-select', 'select', 'number-field', 'password-input', 'search-input', 'radio-group', 'rating', 'rich-text-editor', 'slider', 'switch', 'tags-input', 'textarea', 'toggle', 'toggle-group', 'questionnaire'],
  'Data Display': ['data-table', 'table', 'row-actions', 'chart', 'stat-card', 'card', 'badge', 'avatar', 'avatar-group', 'app-logo', 'item', 'timeline', 'trace', 'tree-view', 'change-diff', 'code-block', 'kbd', 'marker', 'blockquote', 'carousel', 'attachment', 'empty', 'empty-state', 'illustration'],
  'Feedback': ['alert', 'sonner', 'progress', 'skeleton', 'spinner', 'loader'],
  'Overlay': ['dialog', 'alert-dialog', 'confirm-dialog', 'import-dialog', 'sheet', 'drawer', 'popover', 'hover-card', 'tooltip', 'dropdown-menu', 'context-menu'],
  'Navigation': ['sidebar', 'navigation-menu', 'menubar', 'breadcrumb', 'tabs', 'pagination', 'stepper', 'command', 'command-palette'],
  'Layout': ['page-header', 'header-detail', 'accordion', 'collapsible', 'resizable', 'scroll-area', 'separator', 'aspect-ratio', 'device'],
  'Chat': ['bubble', 'message', 'message-scroller', 'chat-widget'],
}
export const categoryOf = Object.fromEntries(Object.entries(CATEGORIES).flatMap(([c, names]) => names.map(n => [n, c])))
