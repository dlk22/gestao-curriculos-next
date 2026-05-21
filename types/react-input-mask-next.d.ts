declare module 'react-input-mask' {
  import * as React from 'react';

  interface ReactInputMaskProps extends React.InputHTMLAttributes<HTMLInputElement> {
    mask: string;
    value?: string;
    onChange?: React.ChangeEventHandler<HTMLInputElement>;
    alwaysShowMask?: boolean;
    maskPlaceholder?: string;
  }

  const ReactInputMask: React.ForwardRefExoticComponent<ReactInputMaskProps & React.RefAttributes<HTMLInputElement>>;
  export default ReactInputMask;
}
