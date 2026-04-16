// Целевой интерфейс, который ожидает клиент
interface IModernPrinter {
  printText(text: string): void;
}

// Существующий класс с устаревшим интерфейсом
class LegacyPrinter {
  printDocument(content: string): void {
    console.log(`Legacy Printer: ${content}`);
  }
}

// Адаптер, преобразующий вызовы IModernPrinter в вызовы LegacyPrinter
class PrinterAdapter implements IModernPrinter {
  private legacyPrinter: LegacyPrinter;

  constructor(legacyPrinter: LegacyPrinter) {
    this.legacyPrinter = legacyPrinter;
  }

  printText(text: string): void {
    this.legacyPrinter.printDocument(text);
  }
}

// Пример использования
const oldPrinter = new LegacyPrinter();
const adapter = new PrinterAdapter(oldPrinter);
adapter.printText('Hello, World!'); // "Legacy Printer: Hello, World!"