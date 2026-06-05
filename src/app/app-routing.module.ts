import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { LoginPage} from './authentication/login/login.page';
import { CreateProfileComponent } from './authentication/sign-up/create-profile/create-profile.component';
import { OtpComponent } from './authentication/otp/otp/otp.component';
import { TabsComponent } from './re-useable-components/tabs/tabs.component';
import { ForgotPasswordComponent } from './authentication/forgot-password/forgot-password/forgot-password.component';
import { VerifyOtpComponent } from './authentication/verify-otp/verify-otp/verify-otp.component';
import { NewPasswordComponent } from './authentication/new-password/new-password/new-password.component';
import { CreatePasswordComponent } from './authentication/create-password/create-password/create-password.component';
import { FilterComponent } from './pages/filter-data/filter/filter.component';
import { EventsComponent } from './pages/events/events/events.component';
import { ProfileComponent } from './pages/profile/profile/profile.component';
import { EditProfileComponent } from './pages/edit-profile/edit-profile/edit-profile.component';
import { AddEventComponent } from './pages/add-events/add-event/add-event.component';
import { AddAttendesComponent } from './pages/add-attendees/add-attendes/add-attendes.component';
import { ConfirmEventComponent } from './pages/confirm-event/confirm-event/confirm-event.component';
import { ViewEventComponent } from './pages/view-event/view-event/view-event.component';
import { EditEventComponent } from './pages/edit-event/edit-event/edit-event.component';
import { CancelEventComponent } from './pages/cancel-event/cancel-event/cancel-event.component';
import { PostponeEventComponent } from './pages/postpone-event/postpone-event/postpone-event.component';
import { SettingsComponent } from './pages/settings/settings/settings.component';
import { NotificationsComponent } from './pages/notifications/notifications/notifications.component';
import { ViewRequestComponent } from './pages/view-request/view-request/view-request.component';
import { AdminViewRequestComponent } from './pages/admin-view-request/admin-view-request.component';
import { ViewResearcherComponent } from './pages/view-researcher/view-researcher/view-researcher.component';
import { MemoriesComponent } from './pages/memories/memories/memories.component';
import { ViewMemoryComponent } from './pages/view-memory/view-memory/view-memory.component';
import { AddCardComponent } from './pages/add-card/add-card/add-card.component';
import { AddNewCardComponent } from './pages/add-new-card/add-new-card/add-new-card.component';
import { MemoryStatusComponent } from './pages/memory-status/memory-status.component';
import { AddMemoryComponent } from './pages/add-memory/add-memory/add-memory.component';
import { AddMomentComponent } from './pages/add-moment/add-moment/add-moment.component';
import { FamilyMembersComponent } from './pages/family-members/family-members/family-members.component';
import { ViewProfileComponent } from './pages/view-profile/view-profile/view-profile.component';
import { AddFamilyMemberComponent } from './pages/add-family-member/add-family-member/add-family-member.component';
import { ReseacherHomeComponent } from './pages/reseacher-home/reseacher-home/reseacher-home.component';
import { ResearchFilterComponent } from './pages/research-filter/research-filter/research-filter.component';
import { ResearchProjectsComponent } from './pages/research-projects/research-projects/research-projects.component';
import { FamilyWorkspaceComponent } from './pages/family-workspace/family-workspace/family-workspace.component';
import { ViewFamilyTreeComponent } from './pages/view-family-tree/view-family-tree/view-family-tree.component';
import { ResearcherNotificationsComponent } from './pages/researcher-notifications/researcher-notifications/researcher-notifications.component';
import { DeclineRequestModalComponent } from './re-useable-components/decline-popup-modal/decline-request-modal/decline-request-modal.component';
import { DeclineRequestAModalComponent } from './re-useable-components/decline-popup-modal/decline-requesta-modal/decline-requesta-modal.component';
import { ResearcherEventsMemoriesComponent } from './pages/research-events-and-projects/researcher-events-memories/researcher-events-memories.component';
import { ResearcherProfileComponent } from './pages/researcher-profile/researcher-profile/researcher-profile.component';
import { DocumentsComponent } from './pages/documents/documents/documents.component';
import { ViewDocumentsComponent } from './pages/view-documents/view-documents/view-documents.component';
import { AddDocumentsComponent } from './pages/add-documents/add-documents/add-documents.component';
import { ViewDocComponent } from './pages/view-doc/view-doc/view-doc.component';
import { ShareDocumentsComponent } from './pages/share-documents/share-documents/share-documents.component';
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
import { ViewWholeFamilyTreeComponent } from './pages/view-whole-family-tree/view-whole-family-tree/view-whole-family-tree.component';
import { ViewMyEventComponent } from './pages/view-my-event/view-my-event.component'; 
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { TermsConditionsComponent } from './pages/terms-conditions/terms-conditions.component';
import { HelpSupportComponent } from './pages/help-support/help-support.component';
import { FamilyMemberDocumentsComponent } from './pages/family-member-documents/family-member-documents/family-member-documents.component';
import { FamMemberRecycleBinComponent } from './pages/fam-member-recycle-bin/fam-member-recycle-bin/fam-member-recycle-bin.component';
import { FamMemberAddDocComponent } from './pages/fam-member-add-doc/fam-member-add-doc/fam-member-add-doc.component';
import { FamMemberViewDocComponent } from './pages/fam-member-view-doc/fam-member-view-doc/fam-member-view-doc.component';
import { FamMemberShareDocsComponent } from './pages/fam-member-share-docs/fam-member-share-docs/fam-member-share-docs.component';
import { CustomerChatbotComponent } from './pages/customer-chatbot/customer-chatbot.component';
import { AccessibilityComponent } from './pages/accessibility/accessibility/accessibility.component';
import { SettingNotificationComponent } from './pages/setting-notification/setting-notification/setting-notification.component';
import { SecurityComponent } from './pages/security/security/security.component';
import { NewFamilyMemberDocsComponent } from './pages/new-family-member-docs/new-family-member-docs.component';


const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full'},
  { path: 'login', component: LoginPage},
  { path: 'verify-otp', component:VerifyOtpComponent},
  { path: 'new-password', component:NewPasswordComponent},
  { path: 'forgot-password', component:ForgotPasswordComponent},
  { path: 'create-password', component: CreatePasswordComponent},
  { path: 'create-profile', component:CreateProfileComponent},
  { path: 'filter', component: FilterComponent},
  { path: 'profile', component: ProfileComponent},
  { path: 'edit-profile', component:EditProfileComponent},
  { path: 'add-event', component: AddEventComponent},
  { path: 'add-attendees', component: AddAttendesComponent},
  { path: 'view-my-event', component: ViewMyEventComponent },
  { path: 'confirm-event', component:ConfirmEventComponent},
  { path: 'view-event', component: ViewEventComponent},
  { path: 'edit-event', component:EditEventComponent},
  { path: 'cancel-event', component: CancelEventComponent},
  { path: 'postpone-event', component:PostponeEventComponent},
  { path: 'notifications', component:NotificationsComponent},
  { path: 'view-request', component: ViewRequestComponent},
  { path: 'admin-view-request', component: AdminViewRequestComponent },
  { path: 'view-researcher', component: ViewResearcherComponent},
  { path: 'view-memory', component: ViewMemoryComponent},
  { path: 'add-card', component:AddCardComponent},
  { path: 'add-new-card', component: AddNewCardComponent},
  { path: 'memory-status', component: MemoryStatusComponent},
  { path: 'add-memory', component:AddMemoryComponent},
  { path: 'add-moment', component: AddMomentComponent},
  { path: 'view-profile', component:ViewProfileComponent},
  { path: 'add-family-member',component:AddFamilyMemberComponent},
  { path: 'researcher-filter', component:ResearchFilterComponent},
  { path: 'family-workspace', component:FamilyWorkspaceComponent},
  { path: 'view-family-tree', component:ViewFamilyTreeComponent},
  { path: 'researcher-Notifications',component:ResearcherNotificationsComponent},
  { path: 'decline-request', component: DeclineRequestModalComponent},
  { path: 'decline-requesta', component: DeclineRequestAModalComponent},
  { path: 'researcher-profile', component:ResearcherProfileComponent},
  { path: 'documents',component:DocumentsComponent},
  { path: 'view-documents', component:ViewDocumentsComponent},
  { path: 'add-documents',component:AddDocumentsComponent},
  { path: 'view-doc',component:ViewDocComponent},
  { path: 'share-documents', component:ShareDocumentsComponent},
  { path: 'recycle-bin', component:RecyclingBinComponent},
  { path: 'researcher-events',component:ResaercherEventsComponent},
  { path: 'researcher-view-events', component:ResearcherViewEventComponent},
  { path: 'family-members-and-docs', component:FamilyMembersAndDocsComponent},
  { path: 'view-researcher-event', component:ViewResearcherEventComponent},
  { path: 'researcher-events-page',component:ResearcherEventsPageComponent},
  { path: 'view-all-family-events', component:ViewAllFamilyEventsComponent},
  { path: 'view-all-family-memories',component:ViewAllFamilyMemoriesComponent},
  { path: 'pending-members',component:PendingMembersComponent},
  { path: 'researcher-add-family-member', component:ResearcherAddFamilyMemberComponent},
  { path: 'add-findings', component:AddFindingsComponent},
  { path: 'view-indi-family-member', component: ViewIndividualFamilyMemberComponent},
  { path: 'send-invitation', component:SendInvitationComponent},
  { path: 'researcher-memories',component:ResearcherMemoriesComponent},
  { path: 'researcher-view-memory', component:ResearcherViewMemoryComponent},
  { path: 'researcher-memory-status',component:ResearcherMemoryStatusComponent},
  { path: 'edit-family-member', component:EditFamilyMemberComponent},
  { path: 'admin-notifications', component:AdminNotificationsComponent},
  { path: 'timeline', component:TimelineComponent},
  { path: 'add-new-project', component:AddNewProjectComponent},
  { path: 'private-records',component:PrivateRecordsComponent},
  { path: 'add-new-private-records', component:AddNewPrivateRecordsComponent},
  { path: 'view-private-doc', component:ViewPrivateDocComponent},
  { path: 'access-management', component:AccessManagementComponent},
  { path: 'admin-filter', component:AdminFilterComponent},
  { path: 'admin-research-projects', component:AdminResearchProjectsComponent},
  { path: 'admin-add-new-project', component:AdminAddNewProjectComponent},
  { path: 'admin-add-findings', component:AdminAddFindingsComponent},
  { path: 'admin-pending-members', component:AdminPendingMembersComponent},
  { path: 'admin-add-member', component:AdminAddMemberComponent},
  { path: 'admin-family-members', component:AdminFamilyMembersComponent},
  { path: 'admin-view-profile',component:AdminViewProfileComponent},
  { path: 'admin-profile', component:AdminProfileComponent},
  { path: 'admin-edit-profile',component:AdminEditProfileComponent},
  { path: 'admin-add-events', component:AdminAddEventsComponent},
  { path: 'admin-add-attendees', component:AdminAddAttendeesComponent},
  { path: 'admin-confirm-event', component:AdminConfirmEventComponent},
  { path: 'admin-view-event', component:AdminViewEventComponent},
  { path: 'admin-edit-event', component:AdminEditEditComponent},
  { path: 'admin-postpone-event', component:AdminPostponeEventComponent},
  { path: 'admin-cancenl-event', component:AdminCancelEventComponent},
  { path: 'admin-documents', component:AdminDocumentsComponent},
  { path: 'admin-add-private-document',component:AdminAddPrivateDocumentComponent},
  { path: 'admin-add-new-private-records', component:AdminAddNewPrivateRecordsComponent},
  { path: 'admin-view-private-doc', component:AdminViewPrivateRecordsComponent},
  { path: 'admin-access-management',component:AdminAccessManagementComponent},
  { path: 'admin-view-doc', component:AdminViewDocComponent},
  { path: 'admin-share-doc', component:AdminShareDocsComponent},
  { path: 'admin-add-doc', component:AdminAddDocComponent},
  { path: 'admin-view-memory', component:AdminViewMemoryComponent},
  { path: 'admin-memory-status',component:AdminMemoryStatusComponent},
  { path: 'family-member-timeline', component:FamilyMemberTimelineComponent},
  { path: 'admin-add-card', component:AdminAddCardComponent},
  { path: 'admin-add-new-card', component:AdminAddNewCardComponent},
  { path: 'admin-timeline', component:AdminTimelineComponent},
  { path: 'view-whole-family-tree', component:ViewWholeFamilyTreeComponent},
  { path: 'privacy-policy', component:PrivacyPolicyComponent},
  { path: 'terms-conditions', component:TermsConditionsComponent},
  { path: 'help-support', component:HelpSupportComponent},
  { path: 'family-member-documents',component: FamilyMemberDocumentsComponent},
  { path: 'fam-member-recycle-bin', component: FamMemberRecycleBinComponent},
  { path: 'fam-member-add-doc', component:FamMemberAddDocComponent},
  { path: 'fam-member-view-doc',component:FamMemberViewDocComponent},
  { path: 'fam-member-share-documents', component: FamMemberShareDocsComponent},
  { path: 'customer-chatbot', component:CustomerChatbotComponent},
  { path: 'accessibility', component: AccessibilityComponent},
  { path: 'setting-notifications', component:SettingNotificationComponent},
  { path: 'security', component:SecurityComponent},
  { path: 'new-family-member-docs', component:NewFamilyMemberDocsComponent},
  {
    path: '',
    component: TabsComponent,
    children: [
      { path: 'home', loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)},
      { path: 'researcher-home', component:ReseacherHomeComponent},
      { path: 'events', component:EventsComponent},
      { path: 'settings', component:SettingsComponent},
      { path: 'memories', component:MemoriesComponent},
      { path: 'family-members', component:FamilyMembersComponent},
      { path: 'researcher-events-memories',component:ResearcherEventsMemoriesComponent},
      { path: 'research-projects', component:ResearchProjectsComponent},
      { path: 'admin-home', component:AdminHomeComponent},
      { path: 'admin-events', component:AdminEventsComponent},
      { path: 'admin-memories', component:AdminMemoriesComponent}
    ]
  },

];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
