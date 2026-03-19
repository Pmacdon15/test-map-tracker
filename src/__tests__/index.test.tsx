import { useEffect } from '@lynx-js/react';

interface AppProps {
  onRender?: () => void;
}

export const App = ({ onRender }: AppProps) => {
  useEffect(() => {
    // This ensures the callback passed from the test is executed
    // once the component mounts/renders.
    if (onRender) {
      onRender();
    }
  }, [onRender]);

  return (
    <view>
      <text style={{ fontSize: '20px', fontWeight: 'bold' }}>
        MapTracker
      </text>
      <text>
        Ready to start tracking?
      </text>
    </view>
  );
};