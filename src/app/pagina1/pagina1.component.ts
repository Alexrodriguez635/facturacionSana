import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagina1',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './pagina1.component.html',
  styleUrl: './pagina1.component.css'
})
export class Pagina1Component {
  form: FormGroup;
  private readonly STORAGE_KEY = 'form_facturacion_data';

  constructor(private formBuilder: FormBuilder){
    this.form = this.formBuilder.group({
  coutDuBus: [0, [Validators.required, Validators.min(0)]],
  coutTaxi: [0, [Validators.required, Validators.min(0)]],
  voiture: [false],
  km: [0, [Validators.required, Validators.min(0)]],
  h: [0, [Validators.required, Validators.min(0)]],
  m: [0, [Validators.required, Validators.min(0), Validators.max(59)]], // Máximo 59 minutos
  cout1: [{value: 0, disabled: true}],
  cout2: [{value: 0, disabled: true}],
  stationnement: [0, [Validators.required, Validators.min(0)]],
  repas: [0, [Validators.required, Validators.min(0)]],
  totalDeplacement: [{value: 0, disabled: true}],
  totalTravailleesH1: [0, [Validators.required, Validators.min(0)]],
  totalTravailleesM1: [0, [Validators.required, Validators.min(0), Validators.max(59)]],
  facturables1: [{value: 0, disabled: true}],
  totalTravailleesH2: [0, [Validators.required, Validators.min(0)]],
  totalTravailleesM2: [0, [Validators.required, Validators.min(0), Validators.max(59)]],
  facturables2: [{value: 0, disabled: true}],
  grandTotal: [{value: 0, disabled: true}]
    });
  }

  ngOnInit() {
  // 1. Intentar cargar datos previos al iniciar
  this.cargarDatosGuardados();

  // 2. Suscribirse a cambios para calcular y GUARDAR
  this.form.valueChanges.subscribe(val => {
    this.ejecutarCalculos(val);
    this.guardarEnLocal(val);
  });
}

private guardarEnLocal(val: any) {
  // Guardamos el objeto como string JSON
  localStorage.setItem(this.STORAGE_KEY, JSON.stringify(val));
}

private cargarDatosGuardados() {
  const datosPrevios = localStorage.getItem(this.STORAGE_KEY);
  if (datosPrevios) {
    // Usamos patchValue para llenar el formulario con lo recuperado
    this.form.patchValue(JSON.parse(datosPrevios), { emitEvent: true });
  }
}

resetearFormulario() {
  if (confirm('¿Estás seguro de que deseas borrar todos los datos?')) {
    localStorage.removeItem(this.STORAGE_KEY);
    this.form.reset({
      coutDuBus: 0,
      coutTaxi: 0,
      voiture: false,
      km: 0,
      h: 0,
      m: 0,
      cout1: 0,
      cout2: 0,
      stationnement: 0,
      repas: 0,
      totalDeplacement: 0,
      totalTravailleesH1: 0,
      totalTravailleesM1: 0,
      facturables1: 0,
      totalTravailleesH2: 0,
      totalTravailleesM2: 0,
      facturables2: 0,
      grandTotal: 0
    });
  }
}
  
ejecutarCalculos(val: any) {
  const valorSeguro = (val: number) => Math.max(0, val || 0);
  const TARIFA_KM = 0.50;
  const TARIFA_HORA = 40.00;

  // 1. Desplazamiento
  const costoKM = valorSeguro(val.km) * TARIFA_KM;
  const costoTraslado = ((val.h || 0) + ((val.m || 0) / 60)) * TARIFA_HORA;
  const totalD = (val.coutDuBus || 0) + (val.coutTaxi || 0) + costoKM + costoTraslado + (val.stationnement || 0) + (val.repas || 0);

  // 2. Interpretación 1
  const fact1 = ((val.totalTravailleesH1 || 0) + ((val.totalTravailleesM1 || 0) / 60)) * TARIFA_HORA;

  // 3. Interpretación 2
  const fact2 = ((val.totalTravailleesH2 || 0) + ((val.totalTravailleesM2 || 0) / 60)) * TARIFA_HORA;

  // --- GRAN TOTAL ---
  const granTotalFinal = totalD + fact1 + fact2;

  this.form.patchValue({
    cout1: costoKM.toFixed(2),
    cout2: costoTraslado.toFixed(2),
    totalDeplacement: totalD.toFixed(2),
    facturables1: fact1.toFixed(2),
    facturables2: fact2.toFixed(2),
    grandTotal: granTotalFinal.toFixed(2) // Asignamos el gran total
  }, { emitEvent: false });
}

imprimir() {
  window.print();
}

}
