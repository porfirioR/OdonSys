import { Component, DoCheck, Input, Self } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { SelectModel } from '../../../../core/models/view/select-model';

@Component({
  selector: 'app-select-input',
  templateUrl: './select-input.component.html',
  styleUrls: ['./select-input.component.scss']
})
export class SelectInputComponent implements ControlValueAccessor, DoCheck {
  @Input() label = ''
  @Input() id = ''
  @Input() colClass = 'col-lg-8'
  @Input() options: SelectModel[] = []
  @Input() placeholder = 'Seleccione o escriba para buscar'
  @Input() clearable = true

  // ng-select solo detecta cambios cuando cambia la referencia del array, pero varias
  // pantallas mutan `options` en el lugar (push, disabled). Se entrega una copia nueva
  // cada vez que cambia el contenido.
  protected items: SelectModel[] = []
  private itemsSignature = ''

  // ng-select usa null como "sin selección"; los formularios del proyecto usan ''.
  protected value: string | null = null
  protected disabled = false
  private onChange: (value: string) => void = () => { }
  protected onTouched: () => void = () => { }

  constructor(@Self() public ngControl: NgControl) {
    this.ngControl.valueAccessor = this
  }

  ngDoCheck(): void {
    const options = this.options ?? []
    const signature = options.map(x => `${x.key}\u0001${x.value}\u0001${x.disabled ? 1 : 0}`).join('\u0002')
    if (signature !== this.itemsSignature) {
      this.itemsSignature = signature
      this.items = options.map(x => new SelectModel(x.key, x.value, x.disabled))
    }
  }

  // Busca por cualquier parte del texto, sin importar mayúsculas ni tildes
  // y permitiendo varias palabras en cualquier orden (ej: "perez juan").
  public searchFn = (term: string, item: SelectModel): boolean => {
    const text = SelectInputComponent.normalize(item.value)
    return SelectInputComponent.normalize(term)
      .split(/\s+/)
      .filter(word => word.length > 0)
      .every(word => text.includes(word))
  }

  protected onValueChange(value: string | null): void {
    this.value = value
    this.onChange(value ?? '')
  }

  writeValue(value: string | null | undefined): void {
    this.value = value === '' || value === undefined ? null : value
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled
  }

  private static normalize = (value: string | null | undefined): string =>
    (value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}
