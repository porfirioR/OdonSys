import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbAccordionModule, NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { AgGridModule } from 'ag-grid-angular';
import { NgxDropzoneModule } from 'ngx-dropzone';
import { NgxMaskDirective, NgxMaskPipe, provideEnvironmentNgxMask } from 'ngx-mask';
import { NgSelectModule } from '@ng-select/ng-select';

import { HeaderComponent } from './components/header/header.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { PrincipalPageComponent } from './components/principal-page/principal-page.component';
import { ProgressComponent } from './components/progress/progress.component';
import { TextNumberComponent } from './components/inputs/text-number-input/text-number-input.component';
import { CheckInputComponent } from './components/inputs/check-input/check-input.component';
import { GridActionsComponent } from './components/grid-actions/grid-actions.component';
import { SelectInputComponent } from './components/inputs/select-input/select-input.component';
// import { AuthenticateComponent } from './components/authenticate/authenticate.component';
// import { RegisterUserComponent } from './components/register-user/register-user.component';
import { ClientsComponent } from './components/my-clients/my-clients.component';
import { UpsertClientComponent } from './components/upsert-client/upsert-client.component';
import { GridBadgeComponent } from './components/grid-badge/grid-badge.component';
import { UploadFileComponent } from './components/upload-file/upload-file.component';
import { ClientDetailComponent } from './components/client-detail/client-detail.component';
import { ToothModalComponent } from './components/tooth-modal/tooth-modal.component';

import * as fromSaving from './store/saving/saving.reducer';
import * as fromRoles from './store/roles/roles.reducer';
import * as fromProcedure from './store/procedures/procedure.reducer';
import * as fromClient from './store/clients/client.reducer';
import * as fromDoctor from './store/doctors/doctor.reducer';
import * as fromTooth from './store/teeth/tooth.reducer';

import { RolesEffects } from './store/roles/roles.effects';
import { ProcedureEffects } from './store/procedures/procedure.effects';
import { ClientEffects } from './store/clients/client.effects';
import { DoctorEffects } from './store/doctors/doctor.effects';
import { ToothEffects } from './store/teeth/tooth.effects';
import { environment } from '../../environments/environment';
import { ClientReportComponent } from './components/client-report/client-report.component';
import * as fromOrthodontic from './store/orthodontics/orthodontic.reducer';
import { OrthodonticEffects } from './store/orthodontics/orthodontic.effects';

@NgModule({
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    RouterModule,
    AgGridModule,
    NgbModule,
    StoreModule.forFeature(fromSaving.savingFeatureKey, fromSaving.reducer),
    StoreModule.forFeature(fromRoles.roleFeatureKey, fromRoles.reducer),
    !environment.production ? StoreDevtoolsModule.instrument() : [],
    // StoreModule.forFeature(fromUserInfo.userInfoFeatureKey, fromUserInfo.reducer),
    StoreModule.forFeature(fromProcedure.proceduresFeatureKey, fromProcedure.reducer),
    StoreModule.forFeature(fromClient.clientsFeatureKey, fromClient.reducer),
    StoreModule.forFeature(fromDoctor.doctorsFeatureKey, fromDoctor.reducer),
    StoreModule.forFeature(fromTooth.teethFeatureKey, fromTooth.reducer),
    EffectsModule.forFeature([RolesEffects, ProcedureEffects, ClientEffects, DoctorEffects, ToothEffects, OrthodonticEffects]),
    NgxDropzoneModule,
    NgxMaskDirective,
    NgxMaskPipe,
    NgbAccordionModule,
    NgSelectModule,
    StoreModule.forFeature(fromOrthodontic.orthodonticsFeatureKey, fromOrthodontic.reducer),
  ],
  declarations: [
    HeaderComponent,
    PrincipalPageComponent,
    NotFoundComponent,
    ProgressComponent,
    TextNumberComponent,
    CheckInputComponent,
    SelectInputComponent,
    GridActionsComponent,
    // AuthenticateComponent,
    // RegisterUserComponent,
    ClientsComponent,
    UpsertClientComponent,
    GridBadgeComponent,
    UploadFileComponent,
    ClientDetailComponent,
    ToothModalComponent,
    ClientReportComponent
  ],
  exports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    AgGridModule,
    NgbModule,
    NgxMaskDirective,
    NgxMaskPipe,
    HeaderComponent,
    PrincipalPageComponent,
    NotFoundComponent,
    ProgressComponent,
    TextNumberComponent,
    CheckInputComponent,
    SelectInputComponent,
    GridActionsComponent,
    // AuthenticateComponent,
    ClientsComponent,
    UpsertClientComponent,
    UploadFileComponent,
    ClientReportComponent
  ],
  providers: [
    provideEnvironmentNgxMask()
  ]
})
export class CoreModule { }
