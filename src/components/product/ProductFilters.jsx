import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import { SORT_OPTIONS } from '../../utils/helpers.js';

export default function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
  sort,
  onSortChange,
}) {
  const categoryOptions = [
    { value: 'all', label: 'Все категории' },
    ...categories.map((name) => ({ value: name, label: name })),
  ];

  return (
    <div className="filters-bar">
      <Input
        label="Поиск"
        type="search"
        placeholder="Название товара"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Select
        label="Категория"
        options={categoryOptions}
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
      />
      <Select
        label="Сортировка"
        options={SORT_OPTIONS}
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
      />
    </div>
  );
}
