import { Component, OnInit, signal } from '@angular/core';
//import { Pais } from '../../../../@shared/models/paises/pais.model';
//import { PaisesService } from '../../../../@shared/services/paises/paises-service';
import { LoadingSpinner } from "../../../../@shared/components/loading-spinner/loading-spinner";
import { ErrorAlert } from "../../../../@shared/components/error-alert/error-alert";
import { Table } from "../../../../@shared/components/table/table";

@Component({
  selector: 'app-paises-lista',
  standalone: true,
  imports: [LoadingSpinner, ErrorAlert, Table],
  templateUrl: './paises-lista.html',
  styleUrl: './paises-lista.css',
})
export class PaisesLista  {

}
