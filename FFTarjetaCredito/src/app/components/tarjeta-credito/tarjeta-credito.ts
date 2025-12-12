import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-tarjeta-credito',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],   
  templateUrl: './tarjeta-credito.html',
  styleUrls: ['./tarjeta-credito.css']
})
export class TarjetaCreditoComponent {

  listtarjetas: any[] = [
    { titular:'Juan Perez', numerotarjeta:'24562515', fechaexpiracion:'11/23', cvv:'123' },
    { titular:'Miguel Golnzalez', numerotarjeta:'22415489', fechaexpiracion:'11/24', cvv:'312' }
  ];

  form!: FormGroup;

  
  constructor(
    private fb: FormBuilder,
    private toastr: ToastrService
  ) {
    this.form = this.fb.group({
      titular: ['', Validators.required],
      numerotarjeta: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(16)]],
      fechaexpiracion: ['', Validators.required],
      cvv: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(3)]]
    });
  }

  agregarTarjeta() {

    const tarjeta = {
      titular: this.form.value.titular,
      numerotarjeta: this.form.value.numerotarjeta,
      fechaexpiracion: this.form.value.fechaexpiracion,
      cvv: this.form.value.cvv
    };

    this.listtarjetas.push(tarjeta);

    
    this.toastr.success('Tarjeta registrada con éxito', 'Registro completado');

    this.form.reset();
  }

  eliminarTarjeta(index: number) {
    this.listtarjetas.splice(index, 1);
    this.toastr.error('La tarjeta fue eliminada', 'Eliminado');
  }
}
