from django.db import models
from django.contrib.postgres.fields import ArrayField
from django.db.models import JSONField

class Recruiter(models.Model):
    """Recruiter/Company Model"""
    userid = models.CharField(max_length=100, unique=True)
    password = models.CharField(max_length=100)  # In production, use Django's auth system
    company_name = models.CharField(max_length=255)
    website = models.URLField(max_length=255)
    about = models.TextField()
    category = models.CharField(max_length=100)
    sector = models.CharField(max_length=100)
    poc_name = models.CharField(max_length=255)
    poc_email = models.EmailField()
    poc_phone = models.CharField(max_length=20)
    poc_alt_email = models.EmailField(blank=True, null=True)
    poc_alt_phone = models.CharField(max_length=20, blank=True, null=True)
    poc_designation = models.CharField(max_length=100, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.company_name

    class Meta:
        db_table = 'recruiters'


class Student(models.Model):
    """Student Model"""
    userid = models.CharField(max_length=100, unique=True)
    password = models.CharField(max_length=100)
    name = models.CharField(max_length=255)
    roll_no = models.CharField(max_length=50, unique=True)
    dob = models.DateField(null=True, blank=True)
    
    # Contact Details
    contact_no = models.CharField(max_length=20)
    alt_contact_no = models.CharField(max_length=20, blank=True, null=True)
    institute_email = models.EmailField()
    personal_email = models.EmailField()
    current_address = models.TextField(blank=True, null=True)
    current_pincode = models.CharField(max_length=10, blank=True, null=True)
    perm_address = models.TextField(blank=True, null=True)
    perm_pincode = models.CharField(max_length=10, blank=True, null=True)
    
    # Academic Details
    program = models.CharField(max_length=50, blank=True, null=True)
    department = models.CharField(max_length=100, blank=True, null=True)
    minor = models.CharField(max_length=100, blank=True, null=True)
    year_of_admission = models.CharField(max_length=4, blank=True, null=True)
    year_of_graduation = models.CharField(max_length=4, blank=True, null=True)
    cgpa = models.DecimalField(max_digits=4, decimal_places=2, null=True, blank=True)
    
    school_10th = models.CharField(max_length=255, blank=True, null=True)
    board_10th = models.CharField(max_length=100, blank=True, null=True)
    percentage_10th = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    year_of_passing_10th = models.CharField(max_length=4, blank=True, null=True)
    
    school_12th = models.CharField(max_length=255, blank=True, null=True)
    board_12th = models.CharField(max_length=100, blank=True, null=True)
    percentage_12th = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    year_of_passing_12th = models.CharField(max_length=4, blank=True, null=True)
    
    resume = models.FileField(upload_to='resumes/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.roll_no})"

    class Meta:
        db_table = 'students'


class Job(models.Model):
    """Job Posting Model"""
    recruiter = models.ForeignKey(Recruiter, on_delete=models.CASCADE, related_name='jobs')
    
    # Job Description
    job_role = models.CharField(max_length=255, blank=True, null=True)
    job_designation = models.CharField(max_length=255, blank=True, null=True)
    job_description = models.TextField(blank=True, null=True)
    job_location = models.CharField(max_length=255, blank=True, null=True)
    bond_type = models.CharField(max_length=50, default='No')
    joining_date = models.DateField(null=True, blank=True)
    expected_number_of_hires = models.IntegerField(default=0)
    number_of_working_weekdays = models.IntegerField(default=5)
    
    # Eligibility Criteria (stored as JSON for SQLite compatibility)
    programs = JSONField(default=list, blank=True)  # ['BTech', 'MTech']
    branches = JSONField(default=list, blank=True)  # ['CS', 'EE']
    cpi = models.CharField(max_length=10, blank=True, null=True)
    backlogs_allowed = models.CharField(max_length=50, default='No')
    older_batch_allowed = models.CharField(max_length=50, default='No')
    other_criteria = models.TextField(blank=True, null=True)
    
    # Package Details (stored as JSON)
    packages = JSONField(default=dict, blank=True)
    # Format: {"BTech": {"ctc": "15 LPA", "description": "..."}, ...}
    
    # Selection Process
    application_deadline = models.DateField(null=True, blank=True)
    ppt = models.CharField(max_length=10, default='No')
    ppt_date = models.DateField(null=True, blank=True)
    resume_shortlisting = models.CharField(max_length=10, default='No')
    resume_shortlisting_date = models.DateField(null=True, blank=True)
    written_test = models.CharField(max_length=10, default='No')
    test_types = JSONField(default=dict, blank=True)
    test_description = models.TextField(blank=True, null=True)
    group_discussion = models.CharField(max_length=10, default='No')
    interview = models.CharField(max_length=10, default='No')
    interview_types = JSONField(default=dict, blank=True)
    interview_description = models.TextField(blank=True, null=True)
    rounds = models.CharField(max_length=10, default='1')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.job_role} at {self.recruiter.company_name}"

    class Meta:
        db_table = 'jobs'


class Application(models.Model):
    """Student Application Model"""
    STATUS_CHOICES = [
        ('Applied', 'Applied'),
        ('Shortlisted', 'Shortlisted'),
        ('Rejected', 'Rejected'),
        ('Selected', 'Selected'),
    ]
    
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='applications')
    job = models.ForeignKey(Job, on_delete=models.CASCADE, related_name='applications')
    status = models.CharField(max_length=50, choices=STATUS_CHOICES, default='Applied')
    applied_date = models.DateField(auto_now_add=True)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.student.name} - {self.job.job_role}"

    class Meta:
        db_table = 'applications'
        unique_together = ['student', 'job']