// Интерфейс наблюдателя
interface IObserver {
  update(message: string): void;
}

// Интерфейс субъекта (наблюдаемого)
interface ISubject {
  attach(observer: IObserver): void;
  detach(observer: IObserver): void;
  notify(): void;
}

// Конкретный субъект — новостное агентство
class NewsAgency implements ISubject {
  private observers: IObserver[] = [];
  private latestNews: string = '';

  attach(observer: IObserver): void {
    this.observers.push(observer);
  }

  detach(observer: IObserver): void {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notify(): void {
    for (const observer of this.observers) {
      observer.update(this.latestNews);
    }
  }

  publishNews(news: string): void {
    this.latestNews = news;
    this.notify();
  }
}

// Конкретный наблюдатель — подписчик
class Subscriber implements IObserver {
  constructor(private name: string) {}

  update(message: string): void {
    console.log(`${this.name} received news: ${message}`);
  }
}

// Пример использования
const agency = new NewsAgency();

const alice = new Subscriber('Alice');
const bob = new Subscriber('Bob');

agency.attach(alice);
agency.attach(bob);

agency.publishNews('TypeScript 6.0 released!');
// Alice received news: TypeScript 6.0 released!
// Bob received news: TypeScript 6.0 released!

agency.detach(bob);
agency.publishNews('JavaScript everywhere!');
// Alice received news: JavaScript everywhere!