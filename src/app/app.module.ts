import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { LoginPage } from './authentication/login/login.page';
import { CreateProfileComponent } from './authentication/sign-up/create-profile/create-profile.component';
import { OtpComponent } from './authentication/otp/otp/otp.component';
import { TabsComponent } from './re-useable-components/tabs/tabs.component';
import { ForgotPasswordComponent } from './authentication/forgot-password/forgot-password/forgot-password.component';
import { VerifyOtpComponent } from './authentication/verify-otp/verify-otp/verify-otp.component';
import { NewPasswordComponent } from './authentication/new-password/new-password/new-password.component';
import { SuccessResetPasswordComponent } from './re-useable-components/success-reset-password/success-reset-password/success-reset-password.component';
import { CreatePasswordComponent } from './authentication/create-password/create-password/create-password.component';
import { FilterComponent } from './pages/filter-data/filter/filter.component';
import { EventsComponent } from './pages/events/events/events.component';
import { ProfileComponent } from './pages/profile/profile/profile.component';
import { EditProfileComponent } from './pages/edit-profile/edit-profile/edit-profile.component';
import { SuccessEditProfileComponent } from './re-useable-components/success-edit-profile/success-edit-profile/success-edit-profile.component';
import { AddEventComponent } from './pages/add-events/add-event/add-event.component';
import { AddAttendesComponent } from './pages/add-attendees/add-attendes/add-attendes.component';
import { ConfirmEventComponent } from './pages/confirm-event/confirm-event/confirm-event.component';
import { SuccessAddEventComponent } from './re-useable-components/success-add-event/success-add-event/success-add-event.component';
import { ViewEventComponent } from './pages/view-event/view-event/view-event.component';
import { EditEventComponent } from './pages/edit-event/edit-event/edit-event.component';
import { SuccessCancelEventComponent } from './re-useable-components/successs-cancel-event/success-cancel-event/success-cancel-event.component';
import { CancelEventComponent } from './pages/cancel-event/cancel-event/cancel-event.component';
import { PostponeEventComponent } from './pages/postpone-event/postpone-event/postpone-event.component';
import { SuccessEditEventComponent } from './re-useable-components/success-edit-event/success-edit-event/success-edit-event.component';
import { DatepickerModalComponent } from './re-useable-components/datepicker-modal/datepicker-modal.component';
import { DatePipe } from '@angular/common';
import { TimePickerModalComponent } from './re-useable-components/time-picker-modal/time-picker-modal/time-picker-modal.component';
import { SettingsComponent } from './pages/settings/settings/settings.component';
import { NotificationsComponent } from './pages/notifications/notifications/notifications.component';
import { ViewRequestComponent } from './pages/view-request/view-request/view-request.component';
import { SuccesssAcceptInviteComponent } from './re-useable-components/success-accept-invite/successs-accept-invite/successs-accept-invite.component';
import { ViewResearcherComponent } from './pages/view-researcher/view-researcher/view-researcher.component';
import { MemoriesComponent } from './pages/memories/memories/memories.component';
import { ViewMemoryComponent } from './pages/view-memory/view-memory/view-memory.component';
import { AddCardComponent } from './pages/add-card/add-card/add-card.component';
import { AddNewCardComponent } from './pages/add-new-card/add-new-card/add-new-card.component';
import { SuccessAddNewCardComponent } from './re-useable-components/success-add-new-card/success-add-new-card/success-add-new-card.component';
import { SuccessPaymentModalComponent } from './re-useable-components/success-payment-modal/success-payment-modal/success-payment-modal.component';
import { MemoryStatusComponent } from './pages/memory-status/memory-status.component';
import { AddMemoryComponent } from './pages/add-memory/add-memory/add-memory.component';
import { AddMomentComponent } from './pages/add-moment/add-moment/add-moment.component';
import { SuccessSaveMomentComponent } from './re-useable-components/success-save-moment/success-save-moment/success-save-moment.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FamilyMembersComponent } from './pages/family-members/family-members/family-members.component';
import { ViewProfileComponent } from './pages/view-profile/view-profile/view-profile.component';
import { ViewImageModalComponent } from './re-useable-components/view-image-modal/view-image-modal/view-image-modal.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { InviteComponent } from './re-useable-components/invite-modal/invite/invite.component';
import { AddFamilyMemberComponent } from './pages/add-family-member/add-family-member/add-family-member.component';
import { SuccessAddFmailyMemberComponent } from './re-useable-components/success-add-family-member/success-add-fmaily-member/success-add-fmaily-member.component';
import { FamilyTreeComponent } from './re-useable-components/family-tree/family-tree/family-tree.component';
import { ReseacherHomeComponent } from './pages/reseacher-home/reseacher-home/reseacher-home.component';
import { ResearchFilterComponent } from './pages/research-filter/research-filter/research-filter.component';
import { ResearchProjectsComponent } from './pages/research-projects/research-projects/research-projects.component';
import { FamilyWorkspaceComponent } from './pages/family-workspace/family-workspace/family-workspace.component';
import { ViewFamilyTreeComponent } from './pages/view-family-tree/view-family-tree/view-family-tree.component';
import { ResearcherNotificationsComponent } from './pages/researcher-notifications/researcher-notifications/researcher-notifications.component';
import { SuccessApproveRequestComponent } from './re-useable-components/success-approve-request/success-approve-request/success-approve-request.component';
import { SuccessDeclineEventComponent } from './re-useable-components/success-decline-event/success-decline-event/success-decline-event.component';
import { SuccessDeclineRequestComponent } from './re-useable-components/success-decline-request/success-decline-request/success-decline-request.component';
import { DeclineRequestModalComponent } from './re-useable-components/decline-popup-modal/decline-request-modal/decline-request-modal.component';
import { DeclineRequestAModalComponent } from './re-useable-components/decline-popup-modal/decline-requesta-modal/decline-requesta-modal.component';
import { ResearcherEventsMemoriesComponent } from './pages/research-events-and-projects/researcher-events-memories/researcher-events-memories.component';
import { ResearcherProfileComponent } from './pages/researcher-profile/researcher-profile/researcher-profile.component';
import { DocumentsComponent } from './pages/documents/documents/documents.component';
import { ViewDocumentsComponent } from './pages/view-documents/view-documents/view-documents.component';
import { AddDocumentsComponent } from './pages/add-documents/add-documents/add-documents.component';
import { SuccessAddDocComponent } from './re-useable-components/success-add-doc/success-add-doc/success-add-doc.component';
import { ViewDocComponent } from './pages/view-doc/view-doc/view-doc.component';
import { SuccessDeleteDocumentComponent } from './re-useable-components/success-delete-document/success-delete-document/success-delete-document.component';
import { ShareDocumentsComponent } from './pages/share-documents/share-documents/share-documents.component';
import { SuccessSendDocComponent } from './re-useable-components/success-send-doc/success-send-doc/success-send-doc.component';
import { RecyclingBinComponent } from './pages/recycling-bin/recycling-bin/recycling-bin.component';
import { ResaercherEventsComponent } from './pages/researcher-events/resaercher-events/resaercher-events.component';
import { ResearcherViewEventComponent } from './pages/researcher-view-events/researcher-view-event/researcher-view-event.component';
import { FamilyMembersAndDocsComponent } from './pages/family-members-and-docs/family-members-and-docs/family-members-and-docs.component';
import { ViewResearcherEventComponent } from './pages/researcher-view-event/view-researcher-event/view-researcher-event.component';
import { ResearcherEventsPageComponent } from './pages/researcher-events-page/researcher-events-page/researcher-events-page.component';
import { ViewAllFamilyEventsComponent } from './pages/view-all-family-events/view-all-family-events/view-all-family-events.component';
import { ViewAllFamilyMemoriesComponent } from './pages/view-all-family-memories/view-all-family-memories/view-all-family-memories.component';
import { PendingMembersComponent } from './pages/pending-members/pending-members/pending-members.component';
import { ResearcherAddFamilyMemberComponent } from './pages/researcher-add-family-member/researcher-add-family-member/researcher-add-family-member.component';
import { AddFindingsComponent } from './pages/add-findings/add-findings/add-findings.component';
import { ViewIndividualFamilyMemberComponent } from './pages/view-individual-family-member/view-individual-family-member/view-individual-family-member.component';
import { SendInvitationComponent } from './pages/send-invitation/send-invitation/send-invitation.component';
import { MemberDeclineRequestComponent } from './re-useable-components/member-decline-request/member-decline-request/member-decline-request.component';
import { ResearcherMemoriesComponent } from './pages/researcher-memories/researcher-memories.component';
import { ResearcherViewMemoryComponent } from './pages/researcher-view-memory/researcher-view-memory.component';
import { ResearcherMemoryStatusComponent } from './researcher-memory-status/researcher-memory-status.component';
import { EditFamilyMemberComponent } from './edit-family-member/edit-family-member.component';
import { AdminHomeComponent } from './pages/admin-home/admin-home/admin-home.component';
import { AdminEventsComponent } from './pages/admin-events/admin-events/admin-events.component';
import { AdminMemoriesComponent } from './pages/admin-memories/admin-memories/admin-memories.component';
import { AdminNotificationsComponent } from './pages/admin-notifications/admin-notifications/admin-notifications.component';
import { TimelineComponent } from './pages/timeline/timeline/timeline.component';
import { AddNewProjectComponent } from './pages/add-new-project/add-new-project/add-new-project.component';
import { PrivateRecordsComponent } from './pages/private-records/private-records/private-records.component';
import { AddNewPrivateRecordsComponent } from './pages/add-new-private-records/add-new-private-records/add-new-private-records.component';
import { ViewPrivateDocComponent } from './pages/view-private-doc/view-private-doc/view-private-doc.component';
import { AccessManagementComponent } from './pages/access-management/access-management/access-management.component';
import { AdminFilterComponent } from './pages/admin-filter/admin-filter/admin-filter.component';
import { AdminResearchProjectsComponent } from './pages/admin-research-projects/admin-research-projects/admin-research-projects.component';
import { AdminAddNewProjectComponent } from './pages/admin-add-new-project/admin-add-new-project/admin-add-new-project.component';
import { AdminAddFindingsComponent } from './pages/admin-add-findings/admin-add-findings/admin-add-findings.component';
import { AdminPendingMembersComponent } from './pages/admin-pending-members/admin-pending-members/admin-pending-members.component';
import { AdminAddMemberComponent } from './pages/admin-add-members/admin-add-member/admin-add-member.component';
import { AdminFamilyMembersComponent } from './pages/admin-family-members/admin-family-members/admin-family-members.component';
import { AdminViewProfileComponent } from './pages/admin-view-profile/admin-view-profile/admin-view-profile.component';
import { AdminProfileComponent } from './pages/admin-profile/admin-profile/admin-profile.component';
import { AdminEditProfileComponent } from './pages/admin-edit-profile/admin-edit-profile/admin-edit-profile.component';
import { AdminAddEventsComponent } from './pages/admin-add-events/admin-add-events/admin-add-events.component';
import { AdminAddAttendeesComponent } from './pages/addmin-add-attendees/admin-add-attendees/admin-add-attendees.component';
import { AdminConfirmEventComponent } from './pages/admin-confirm-event/admin-confirm-event/admin-confirm-event.component';
import { AdminViewEventComponent } from './pages/admin-view-event/admin-view-event/admin-view-event.component';
import { AdminEditEditComponent } from './pages/admin-edit-event/admin-edit-edit/admin-edit-edit.component';
import { AdminPostponeEventComponent } from './pages/admin-postpone-event/admin-postpone-event/admin-postpone-event.component';
import { AdminCancelEventComponent } from './pages/admin-cancel-event/admin-cancel-event/admin-cancel-event.component';
import { AdminDocumentsComponent } from './pages/admin-documents/admin-documents/admin-documents.component';
import { AdminAddPrivateDocumentComponent } from './pages/admin-add-private-document/admin-add-private-document/admin-add-private-document.component';
import { AdminAddNewPrivateRecordsComponent } from './pages/admin-add-new-private-records/admin-add-new-private-records/admin-add-new-private-records.component';
import { AdminViewPrivateRecordsComponent } from './pages/admin-view-private-records/admin-view-private-records/admin-view-private-records.component';
import { AdminAccessManagementComponent } from './pages/admin-access-management/admin-access-management/admin-access-management.component';
import { AdminViewDocComponent } from './pages/admin-view-doc/admin-view-doc/admin-view-doc.component';
import { AdminShareDocsComponent } from './pages/admin-share-docs/admin-share-docs/admin-share-docs.component';
import { AdminAddDocComponent } from './pages/admin-add-doc/admin-add-doc/admin-add-doc.component';
import { AdminViewMemoryComponent } from './pages/admin-view-memory/admin-view-memory/admin-view-memory.component';
import { AdminMemoryStatusComponent } from './pages/admin-memory-status/admin-memory-status/admin-memory-status.component';
import { FamilyMemberTimelineComponent } from './pages/family-member-timeline/family-member-timeline.component';
import { AdminAddCardComponent } from './pages/admin-add-card/admin-add-card/admin-add-card.component';
import AdminAddNewCardComponent from './pages/admin-add-new-card/admin-add-card/admin-add-card.component';
import { AdminTimelineComponent } from './pages/admin-timeline/admin-timeline/admin-timeline.component';
import { ResearcherTreeDiagramComponent } from './re-useable-components/researcher-tree-diagram/researcher-tree-diagram.component';
import { DefaultTreeDiagramComponent } from './re-useable-components/default-tree-diagram/default-tree-diagram.component';
import { SuccessRequestPermissionComponent } from './re-useable-components/success-request-permission/success-request-permission.component';
import { ViewWholeFamilyTreeComponent } from './pages/view-whole-family-tree/view-whole-family-tree/view-whole-family-tree.component';
import { FamilyMemberDocumentsComponent } from './pages/family-member-documents/family-member-documents/family-member-documents.component';
import { FamMemberRecycleBinComponent } from './pages/fam-member-recycle-bin/fam-member-recycle-bin/fam-member-recycle-bin.component';
import { FamMemberAddDocComponent } from './pages/fam-member-add-doc/fam-member-add-doc/fam-member-add-doc.component';
import { FamMemberViewDocComponent } from './pages/fam-member-view-doc/fam-member-view-doc/fam-member-view-doc.component';
import { FamMemberShareDocsComponent } from './pages/fam-member-share-docs/fam-member-share-docs/fam-member-share-docs.component';
import { TreeLayoutComponent } from './re-useable-components/tree-layout/tree-layout/tree-layout.component';
import { SettingNotificationComponent } from './pages/setting-notification/setting-notification/setting-notification.component';
import { ReportProblemComponent } from './pages/report-problem/report-problem/report-problem.component';
import { OtherReportComponent } from './pages/other-report/other-report/other-report.component';
import { AccessibilityComponent } from './pages/accessibility/accessibility/accessibility.component';
import { SecurityComponent } from './pages/security/security/security.component';
import { LogoutModalComponent } from './re-useable-components/logout-modal/logout-modal/logout-modal.component';
import { DeleteAccountModalComponent } from './re-useable-components/success-delete-account/delete-account-modal/delete-account-modal.component';
import { SuccessRequestDocComponent } from './re-useable-components/success-request-doc/success-request-doc.component';
import { NewFamilyMemberDocsComponent } from './pages/new-family-member-docs/new-family-member-docs.component';

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule, LoginPage, 
    CreateProfileComponent, OtpComponent, TabsComponent, ForgotPasswordComponent, 
    VerifyOtpComponent, NewPasswordComponent, SuccessResetPasswordComponent, CreatePasswordComponent, 
    FilterComponent, EventsComponent, ProfileComponent, EditProfileComponent, SuccessEditProfileComponent, 
    AddEventComponent, AddAttendesComponent, ConfirmEventComponent, SuccessAddEventComponent, 
    ViewEventComponent, EditEventComponent, SuccessCancelEventComponent, CancelEventComponent, 
    PostponeEventComponent, SuccessEditEventComponent, DatepickerModalComponent, TimePickerModalComponent, 
    SettingsComponent, NotificationsComponent, ViewRequestComponent, SuccesssAcceptInviteComponent, 
    ViewResearcherComponent, MemoriesComponent, ViewMemoryComponent, AddCardComponent, AddNewCardComponent, 
    SuccessAddNewCardComponent, SuccessPaymentModalComponent, MemoryStatusComponent, AddMemoryComponent, 
    AddMomentComponent, SuccessSaveMomentComponent, ReactiveFormsModule, FamilyMembersComponent,
    ViewProfileComponent, ViewImageModalComponent,DashboardComponent, InviteComponent, AddFamilyMemberComponent,
    SuccessAddFmailyMemberComponent,FamilyTreeComponent,ReseacherHomeComponent,ResearchFilterComponent, 
    ResearchProjectsComponent, FamilyWorkspaceComponent, ViewFamilyTreeComponent, ResearcherNotificationsComponent, 
    SuccessApproveRequestComponent,SuccessDeclineRequestComponent, DeclineRequestModalComponent,ResearcherEventsMemoriesComponent,
    ResearcherProfileComponent,DocumentsComponent,ViewDocumentsComponent,AddDocumentsComponent, SuccessAddDocComponent, 
    ViewDocComponent, SuccessDeleteDocumentComponent, ShareDocumentsComponent, SuccessSendDocComponent, 
    RecyclingBinComponent, ResaercherEventsComponent,ResearcherViewEventComponent,FamilyMembersAndDocsComponent,
    ViewResearcherEventComponent,ResearcherEventsPageComponent,ViewAllFamilyEventsComponent,ViewAllFamilyMemoriesComponent,
    PendingMembersComponent,ResearcherAddFamilyMemberComponent,AddFindingsComponent,ViewIndividualFamilyMemberComponent, 
    SendInvitationComponent, MemberDeclineRequestComponent,ResearcherMemoriesComponent,ResearcherViewMemoryComponent,
    ResearcherMemoryStatusComponent,EditFamilyMemberComponent,AdminHomeComponent,AdminEventsComponent,AdminFilterComponent,
    AdminMemoriesComponent,AdminNotificationsComponent,TimelineComponent,AddNewProjectComponent,PrivateRecordsComponent,
    AddNewPrivateRecordsComponent,ViewPrivateDocComponent,AccessManagementComponent,AdminResearchProjectsComponent,
    AdminAddNewProjectComponent,AdminAddFindingsComponent,AdminPendingMembersComponent,AdminAddMemberComponent,
    AdminFamilyMembersComponent,AdminViewProfileComponent,AdminProfileComponent,AdminEditProfileComponent,
    AdminAddEventsComponent,AdminAddAttendeesComponent,AdminConfirmEventComponent,AdminViewEventComponent,
    AdminEditEditComponent,AdminPostponeEventComponent,AdminCancelEventComponent,AdminDocumentsComponent,
    AdminAddPrivateDocumentComponent,AdminAddNewPrivateRecordsComponent,AdminViewPrivateRecordsComponent,
    AdminAccessManagementComponent,AdminViewDocComponent,AdminShareDocsComponent,AdminAddDocComponent,
    AdminViewMemoryComponent,AdminMemoryStatusComponent,FamilyMemberTimelineComponent,AdminAddCardComponent,
    AdminAddNewCardComponent,AdminPostponeEventComponent,AdminTimelineComponent,ResearcherTreeDiagramComponent,
    FamilyMemberDocumentsComponent,FamMemberRecycleBinComponent,FamMemberAddDocComponent,FamMemberViewDocComponent,
    FamMemberShareDocsComponent,SettingNotificationComponent,ReportProblemComponent,OtherReportComponent,
    AccessibilityComponent,SettingNotificationComponent,SecurityComponent,LogoutModalComponent,DeleteAccountModalComponent,
    SuccessRequestDocComponent,NewFamilyMemberDocsComponent
  ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent],
})
export class AppModule {}
