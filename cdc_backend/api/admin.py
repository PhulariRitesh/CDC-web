from django.contrib import admin
from .models import Recruiter, Student, Job, Application

@admin.register(Recruiter)
class RecruiterAdmin(admin.ModelAdmin):
    list_display = ['company_name', 'poc_name', 'poc_email', 'category', 'sector', 'created_at']
    search_fields = ['company_name', 'poc_name', 'poc_email']
    list_filter = ['category', 'sector', 'created_at']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Company Information', {
            'fields': ('company_name', 'website', 'about', 'category', 'sector')
        }),
        ('POC Details', {
            'fields': ('poc_name', 'poc_email', 'poc_phone', 'poc_alt_email', 'poc_alt_phone', 'poc_designation')
        }),
        ('Login Credentials', {
            'fields': ('userid', 'password')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at')
        }),
    )


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ['name', 'roll_no', 'program', 'department', 'cgpa', 'institute_email']
    search_fields = ['name', 'roll_no', 'institute_email', 'personal_email']
    list_filter = ['program', 'department', 'year_of_admission', 'year_of_graduation']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'roll_no', 'dob')
        }),
        ('Contact Details', {
            'fields': ('contact_no', 'alt_contact_no', 'institute_email', 'personal_email', 
                      'current_address', 'current_pincode', 'perm_address', 'perm_pincode')
        }),
        ('Academic Details', {
            'fields': ('program', 'department', 'minor', 'year_of_admission', 'year_of_graduation', 'cgpa')
        }),
        ('10th Class Details', {
            'fields': ('school_10th', 'board_10th', 'percentage_10th', 'year_of_passing_10th')
        }),
        ('12th Class Details', {
            'fields': ('school_12th', 'board_12th', 'percentage_12th', 'year_of_passing_12th')
        }),
        ('Resume', {
            'fields': ('resume',)
        }),
        ('Login Credentials', {
            'fields': ('userid', 'password')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at')
        }),
    )


@admin.register(Job)
class JobAdmin(admin.ModelAdmin):
    list_display = ['job_role', 'get_company_name', 'job_location', 'expected_number_of_hires', 'created_at']
    search_fields = ['job_role', 'job_designation', 'job_location', 'recruiter__company_name']
    list_filter = ['recruiter__company_name', 'job_location', 'created_at']
    readonly_fields = ['created_at', 'updated_at']
    
    def get_company_name(self, obj):
        return obj.recruiter.company_name
    get_company_name.short_description = 'Company'
    
    fieldsets = (
        ('Job Description', {
            'fields': ('recruiter', 'job_role', 'job_designation', 'job_description', 
                      'job_location', 'bond_type', 'joining_date', 'expected_number_of_hires', 
                      'number_of_working_weekdays')
        }),
        ('Eligibility Criteria', {
            'fields': ('programs', 'branches', 'cpi', 'backlogs_allowed', 
                      'older_batch_allowed', 'other_criteria')
        }),
        ('Package Details', {
            'fields': ('packages',)
        }),
        ('Selection Process', {
            'fields': ('application_deadline', 'ppt', 'ppt_date', 'resume_shortlisting', 
                      'resume_shortlisting_date', 'written_test', 'test_types', 'test_description',
                      'group_discussion', 'interview', 'interview_types', 'interview_description', 'rounds')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at')
        }),
    )


@admin.register(Application)
class ApplicationAdmin(admin.ModelAdmin):
    list_display = ['get_student_name', 'get_job_role', 'get_company_name', 'status', 'applied_date']
    search_fields = ['student__name', 'job__job_role', 'job__recruiter__company_name']
    list_filter = ['status', 'applied_date', 'job__recruiter__company_name']
    readonly_fields = ['created_at', 'updated_at', 'applied_date']
    
    def get_student_name(self, obj):
        return obj.student.name
    get_student_name.short_description = 'Student'
    
    def get_job_role(self, obj):
        return obj.job.job_role
    get_job_role.short_description = 'Job Role'
    
    def get_company_name(self, obj):
        return obj.job.recruiter.company_name
    get_company_name.short_description = 'Company'
    
    fieldsets = (
        ('Application Details', {
            'fields': ('student', 'job', 'status')
        }),
        ('Timestamps', {
            'fields': ('applied_date', 'created_at', 'updated_at')
        }),
    )