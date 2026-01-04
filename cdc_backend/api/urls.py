from django.urls import path
from . import views

urlpatterns = [
    
    path('auth/login', views.login_view, name='login'),
    
    
    path('recruiter/apply', views.recruiter_signup, name='recruiter_signup'),
    path('recruiter/profile/<int:id>', views.get_recruiter_profile, name='get_recruiter_profile'),
    path('recruiter/profile/<int:id>/update', views.update_recruiter_profile, name='update_recruiter_profile'),
    path('recruiter/poc/<int:id>', views.update_poc, name='update_poc'),
    path('recruiter/job/create', views.create_job, name='create_job'),
    path('recruiter/job/updateDescription/<int:jobid>', views.update_job_description, name='update_job_description'),
    path('recruiter/job/<int:jobid>/eligibility', views.update_eligibility, name='update_eligibility'),
    path('recruiter/job/<int:jobid>/package', views.update_package, name='update_package'),
    path('recruiter/job/<int:jobid>/selection', views.update_selection_process, name='update_selection_process'),
    path('recruiter/jobs/<int:recruiter_id>', views.get_recruiter_jobs, name='get_recruiter_jobs'),
    path('recruiter/applications/<int:recruiter_id>', views.get_recruiter_applications, name='get_recruiter_applications'),
    
    
    path('student/profile/<int:id>', views.get_student_profile, name='get_student_profile'),
    path('student/contact/<int:id>', views.update_student_contact, name='update_student_contact'),
    path('student/academic/<int:id>', views.update_student_academic, name='update_student_academic'),
    path('student/resume/upload/<int:id>', views.upload_resume, name='upload_resume'),
    path('student/jobs', views.get_all_jobs, name='get_all_jobs'),
    path('student/apply/<int:jobid>', views.apply_to_job, name='apply_to_job'),
    
    
    path('health', views.health_check, name='health'),
    path('debug/all', views.debug_all, name='debug_all'),
]