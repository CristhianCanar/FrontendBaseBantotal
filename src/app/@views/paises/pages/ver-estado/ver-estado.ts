import { Component, signal } from '@angular/core';
import { LoadingSpinner } from "../../../../@shared/components/loading-spinner/loading-spinner";
import { ErrorAlert } from "../../../../@shared/components/error-alert/error-alert";
import { FormsModule } from '@angular/forms';
//import { Estado } from '../../../../@shared/models/estados/estado.model';
//import { EstadosService } from '../../../../@shared/services/estados/estados-service';
//import { ObtenerEstadosByPaisRequest } from '../../../../@shared/models/estados/obtener-estados-by-pais-request.model';
import { DetailCard } from "../../../../@shared/components/detail-card/detail-card";
import { EmptyState } from "../../../../@shared/components/empty-state/empty-state";
import { SearchForm } from "../../../../@shared/components/search-form/search-form";

@Component({
  selector: 'app-ver-estado',
  standalone: true,
  imports: [FormsModule, LoadingSpinner, ErrorAlert, DetailCard, DetailCard, EmptyState, SearchForm],
  templateUrl: './ver-estado.html',
  styleUrl: './ver-estado.css',
})
export class VerEstado {

}
