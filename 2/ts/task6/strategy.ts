// Интерфейс стратегии сортировки
interface ISortStrategy {
  sort(data: number[]): number[];
}

// Конкретная стратегия: сортировка по возрастанию
class AscendingSort implements ISortStrategy {
  sort(data: number[]): number[] {
    return [...data].sort((a, b) => a - b);
  }
}

// Конкретная стратегия: сортировка по убыванию
class DescendingSort implements ISortStrategy {
  sort(data: number[]): number[] {
    return [...data].sort((a, b) => b - a);
  }
}

// Контекст, использующий стратегию
class DataProcessor {
  private strategy: ISortStrategy;

  constructor(strategy: ISortStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: ISortStrategy): void {
    this.strategy = strategy;
  }

  process(data: number[]): number[] {
    return this.strategy.sort(data);
  }
}

// Пример использования
const numbers = [5, 2, 9, 1, 7];

const processor = new DataProcessor(new AscendingSort());
console.log('Ascending:', processor.process(numbers)); // [1, 2, 5, 7, 9]

processor.setStrategy(new DescendingSort());
console.log('Descending:', processor.process(numbers)); // [9, 7, 5, 2, 1]