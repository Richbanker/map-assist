import { act, renderHook } from '@testing-library/react';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 500));
    expect(result.current).toBe('initial');
  });

  it('only publishes the latest value after the full delay', () => {
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: '' } }
    );

    rerender({ value: 'a' });
    act(() => { jest.advanceTimersByTime(300); });
    rerender({ value: 'ab' });
    act(() => { jest.advanceTimersByTime(200); });
    expect(result.current).toBe('');
    act(() => { jest.advanceTimersByTime(299); });
    expect(result.current).toBe('');
    act(() => { jest.advanceTimersByTime(1); });
    expect(result.current).toBe('ab');
  });

  it('preserves function values without invoking them', () => {
    const first = jest.fn(() => 'first');
    const second = jest.fn(() => 'second');
    const { result, rerender } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: first } }
    );
    expect(result.current).toBe(first);
    rerender({ value: second });
    act(() => { jest.advanceTimersByTime(499); });
    expect(result.current).toBe(first);
    act(() => { jest.advanceTimersByTime(1); });
    expect(result.current).toBe(second);
    expect(first).not.toHaveBeenCalled();
    expect(second).not.toHaveBeenCalled();
  });

  it('cancels the pending timer when the component unmounts', () => {
    const { rerender, unmount } = renderHook(
      ({ value }) => useDebounce(value, 500),
      { initialProps: { value: '' } }
    );

    rerender({ value: 'query' });
    expect(jest.getTimerCount()).toBeGreaterThan(0);
    unmount();
    expect(jest.getTimerCount()).toBe(0);
  });
});
