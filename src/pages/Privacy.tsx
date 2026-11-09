import { site } from '../content/site'
import { ExampleTag } from '../components/ExampleTag'
import { PlaceholderPage } from '../components/PlaceholderPage'

export function Privacy() {
  return (
    <PlaceholderPage title="Политика за поверителност">
      <title>{`Политика за поверителност | ${site.brandName}`}</title>
      <ExampleTag>Временен текст</ExampleTag>
      <p className="max-w-[34em]">
        Тук стои политиката за поверителност на клиента. Тя трябва да обхваща формите за контакт, календара за
        записване, имейл списъка и аналитиката, да е съобразена с GDPR и да бъде прегледана от юрист преди
        пускането на сайта.
      </p>
    </PlaceholderPage>
  )
}
