import { useEffect, useRef, useState } from 'react';
import type { Product } from '../../types/catalog';
import { commerceActions } from '../../state/commerce/commerce';
import { changeColor, changeSize, selectedVariant } from './selection';

export function useProductPurchase(product: Product) {
  const [selection, setSelection] = useState({ color: '', size: '' });
  const [feedback, setFeedback] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const add = (size = selection.size) => {
    const next = { ...selection, size };
    const sku = selectedVariant(product, next);
    if (!sku || !commerceActions.add(product.id, sku.skuId)) return false;
    setSelection(next);
    setFeedback('Added to bag');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(''), 2200);
    return true;
  };
  return {
    selection, feedback, add,
    sku: selectedVariant(product, selection),
    chooseColor(color: string) { setFeedback(''); setSelection(current => changeColor(product, current, color)); },
    chooseSize(size: string) {
      setFeedback('');
      setSelection(current => changeSize(product, current, size));
    },
  };
}
