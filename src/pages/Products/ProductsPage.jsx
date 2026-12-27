import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../../hooks/useFetch.js';
import useDebounce from '../../hooks/useDebounce.js';
import useProductActions from '../../hooks/useProductActions.js';
import { endpoints } from '../../services/api.js';
import { filterAndSortProducts } from '../../utils/helpers.js';
import DataState from '../../components/common/DataState.jsx';
import ProductFilters from '../../components/product/ProductFilters.jsx';
import ProductList from '../../components/product/ProductList.jsx';

export default function ProductsPage() {
  const { data, loading, error, refetch } = useFetch(endpoints.products);
  const actions = useProductActions();

  // фильтры живут в URL (useSearchParams) — ссылкой можно поделиться, «Назад» работает
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || 'all';
  const sort = searchParams.get('sort') || 'default';

  const [search, setSearch] = useState(query);
  const debouncedSearch = useDebounce(search, 500);

  // setSearchParams меняет идентичность при каждой смене URL — держим её в ref,
  // чтобы updateParam был стабильным и useEffect ниже не запускался лишний раз
  const setParamsRef = useRef(setSearchParams);
  setParamsRef.current = setSearchParams;

  const updateParam = useCallback((key, value, emptyValue) => {
    setParamsRef.current(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!value || value === emptyValue) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true }
    );
  }, []);

  // в URL попадает уже «успокоившееся» значение поиска
  useEffect(() => {
    updateParam('q', debouncedSearch.trim(), '');
  }, [debouncedSearch, updateParam]);

  const categories = useMemo(
    () => (data ? [...new Set(data.map((product) => product.category))] : []),
    [data]
  );

  // useMemo: фильтрация + сортировка пересчитываются только при смене данных или фильтров
  const visibleProducts = useMemo(
    () => filterAndSortProducts(data ?? [], { query, category, sort }),
    [data, query, category, sort]
  );

  return (
    <section>
      <h1>Каталог</h1>
      <ProductFilters
        search={search}
        onSearchChange={setSearch}
        category={category}
        onCategoryChange={(value) => updateParam('category', value, 'all')}
        categories={categories}
        sort={sort}
        onSortChange={(value) => updateParam('sort', value, 'default')}
      />

      <DataState
        loading={loading}
        error={error}
        onRetry={refetch}
        isEmpty={visibleProducts.length === 0}
        emptyMessage="Товары не найдены"
      >
        <ProductList products={visibleProducts} {...actions} />
      </DataState>
    </section>
  );
}
