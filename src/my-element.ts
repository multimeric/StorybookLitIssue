import { LitElement, html } from 'lit'
import { customElement, property } from 'lit/decorators.js'

export type MyElementProps = {
  contents: string
}

/**
 * Displays content
 * @tag my-element
 */
@customElement('my-element')
export class MyElement extends LitElement {

  /**
   * String to display
   */
  @property({ type: String})
  contents = ""

  render() {
    return html`
      <div>
      ${this.contents}
      </div>
    `
  }

}

declare global {
  interface HTMLElementTagNameMap {
    'my-element': MyElement
  }
}
