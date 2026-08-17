import icons from 'url:../../img/icons.svg';

export default class View {
  _data;

  /**
   * Eender the received object to the DOM
   * @param {Object | Object[]} data The data to be rendered (e.g. recipe)
   * @param {boolean} [render=true] If false, create markup strings instead of rendering to the DOM
   * @returns {undefined | string} A markup string is returned if render=false
   * @this {Object} View instance
   * @author Rohit Salvi
   * @todo Finished
   */
  render(data, render = true) {
    if (!data || (Array.isArray(data) && data.length === 0))
      return this.renderError();

    this._data = data;
    const htmlMarkup = this._generateMarkup();

    if (!render) return htmlMarkup;

    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', htmlMarkup);
  }

  update(data) {
    if (!data || (Array.isArray(data) && data.length === 0)) return;

    this._data = data;
    const newHtmlMarkup = this._generateMarkup();

    const newDOM = document
      .createRange()
      .createContextualFragment(newHtmlMarkup);
    const newElements = newDOM.querySelectorAll('*');
    const currentElements = this._parentElement.querySelectorAll('*');

    newElements.forEach((newEl, i) => {
      const curEl = currentElements[i];
      newEl.isEqualNode(curEl);

      //  Updates changed text
      if (
        !newEl.isEqualNode(curEl) &&
        newEl.firstChild?.nodeValue.trim() !== ''
      ) {
        curEl.textContent = newEl.textContent;
      }

      // Update change attributes
      if (!newEl.isEqualNode(curEl)) {
        Array.from(newEl.attributes).forEach(attribute =>
          curEl.setAttribute(attribute.name, attribute.value),
        );
      }
    });
  }

  renderSpinner() {
    const renderSpinnerHTML = `
      <div class="spinner">
        <svg>
          <use href="${icons}#icon-loader"></use>
        </svg>
      </div>
    `;

    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', renderSpinnerHTML);
  }

  renderError(message = this._errorMessage) {
    const errorHTML = `
      <div class="error">
        <div>
          <svg>
            <use href="${icons}#icon-alert-triangle"></use>
          </svg>
        </div>
        <p>${message}</p>
      </div>    
    `;
    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', errorHTML);
  }

  renderMessage(message = this._message) {
    const messageHTML = `
      <div class="message">
        <div>
          <svg>
            <use href="${icons}#icon-smile"></use>
          </svg>
        </div>
        <p>${message}</p>
      </div>    
    `;
    this._clear();
    this._parentElement.insertAdjacentHTML('afterbegin', messageHTML);
  }

  _clear() {
    this._parentElement.innerHTML = '';
  }
}
