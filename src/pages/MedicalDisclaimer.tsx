import { site } from '../content/site'
import { ExampleTag } from '../components/ExampleTag'
import { PlaceholderPage } from '../components/PlaceholderPage'

export function MedicalDisclaimer() {
  return (
    <PlaceholderPage title="Медицински отказ от отговорност">
      <title>{`Медицински отказ от отговорност | ${site.brandName}`}</title>
      <ExampleTag>Временен текст</ExampleTag>
      <p className="max-w-[34em]">
        Тук стои медицинският отказ от отговорност на клиента. Той трябва ясно да казва, че консултациите за сън са
        информация и подкрепа, не поставят диагноза, не лекуват никакво състояние и не заместват педиатъра.
      </p>
    </PlaceholderPage>
  )
}
