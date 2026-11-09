import { Link } from 'react-router'
import { site } from '../content/site'
import { PlaceholderPage } from '../components/PlaceholderPage'

export function NotFound() {
  return (
    <PlaceholderPage title="Не успяхме да намерим тази страница">
      <title>{`Страницата не е намерена | ${site.brandName}`}</title>
      <p>Възможно е линкът да е стар или да има грешка в него.</p>
      <Link to="/" className="font-semibold">
        Към началната страница
      </Link>
    </PlaceholderPage>
  )
}
