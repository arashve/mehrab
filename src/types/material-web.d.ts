import type React from 'react';

type MdElementProps<T = HTMLElement> = React.DetailedHTMLProps<
  React.HTMLAttributes<T>,
  T
> & {
  slot?: string;
  disabled?: boolean;
  [key: string]: unknown;
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'md-filled-button': MdElementProps & {
        type?: 'button' | 'submit' | 'reset';
        'trailing-icon'?: boolean;
        'has-icon'?: boolean;
        href?: string;
      };
      'md-filled-tonal-button': MdElementProps & {
        type?: 'button' | 'submit' | 'reset';
        'trailing-icon'?: boolean;
        'has-icon'?: boolean;
      };
      'md-outlined-button': MdElementProps & {
        type?: 'button' | 'submit' | 'reset';
        'trailing-icon'?: boolean;
      };
      'md-text-button': MdElementProps & {
        type?: 'button' | 'submit' | 'reset';
        'trailing-icon'?: boolean;
      };
      'md-fab': MdElementProps & {
        variant?: 'surface' | 'primary' | 'secondary' | 'tertiary';
        size?: 'small' | 'medium' | 'large';
        label?: string;
        lowered?: boolean;
      };
      'md-icon-button': MdElementProps & {
        toggle?: boolean;
        selected?: boolean;
        type?: 'button' | 'submit' | 'reset';
      };
      'md-filled-tonal-icon-button': MdElementProps & {
        toggle?: boolean;
        selected?: boolean;
        type?: 'button' | 'submit' | 'reset';
      };
      'md-icon': MdElementProps;
      'md-ripple': MdElementProps & {
        for?: string;
      };
      'md-elevation': MdElementProps;
      'md-focus-ring': MdElementProps & {
        for?: string;
        inward?: boolean;
      };
      'md-tabs': MdElementProps & {
        'active-tab-index'?: number;
        'auto-activate'?: boolean;
      };
      'md-primary-tab': MdElementProps & {
        active?: boolean;
        'inline-icon'?: boolean;
      };
      'md-secondary-tab': MdElementProps & {
        active?: boolean;
      };
      'md-chip-set': MdElementProps;
      'md-filter-chip': MdElementProps & {
        label?: string;
        selected?: boolean;
        elevated?: boolean;
        removable?: boolean;
      };
      'md-filled-text-field': MdElementProps & {
        label?: string;
        value?: string;
        type?: string;
        placeholder?: string;
        required?: boolean;
        error?: boolean;
        'error-text'?: string;
        'supporting-text'?: string;
        rows?: number;
        dir?: 'rtl' | 'ltr';
      };
      'md-outlined-text-field': MdElementProps & {
        label?: string;
        value?: string;
        type?: string;
        placeholder?: string;
        required?: boolean;
        error?: boolean;
        'error-text'?: string;
        'supporting-text'?: string;
        rows?: number;
        dir?: 'rtl' | 'ltr';
      };
      'md-dialog': MdElementProps & {
        open?: boolean;
        type?: 'alert' | string;
        quick?: boolean;
      };
      'md-divider': MdElementProps & {
        inset?: boolean;
      };
      'md-elevated-card': MdElementProps;
      'md-filled-card': MdElementProps;
      'md-outlined-card': MdElementProps;
    }
  }
}
