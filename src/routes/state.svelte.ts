export class HomePageState {
  // target the element with id = about-0, about-1, onward and give a style to it ul, ol and li with tailwind classes
  setAboutStyle = (id: string) => {
    const aboutElement = document.getElementById(id)
    if (aboutElement) {
      const ulElements = aboutElement.getElementsByTagName('ul')
      for (const ul of ulElements) {
        ul.classList.add('list-disc', 'pl-5', 'mb-2')
      }
      const olElements = aboutElement.getElementsByTagName('ol')
      for (const ol of olElements) {
        ol.classList.add('list-decimal', 'pl-5', 'mb-2')
      }
      const liElements = aboutElement.getElementsByTagName('li')
      for (const li of liElements) {
        li.classList.add('mb-1')
      }
    }
  }
}