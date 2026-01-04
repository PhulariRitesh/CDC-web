from rest_framework import serializers
from .models import Recruiter, Student, Job, Application

class RecruiterSerializer(serializers.ModelSerializer):
    """Serializer for Recruiter model"""
    
    class Meta:
        model = Recruiter
        fields = '__all__'
        extra_kwargs = {
            'password': {'write_only': True}
        }


class RecruiterSignupSerializer(serializers.Serializer):
    """Serializer for Recruiter signup"""
    companyName = serializers.CharField(max_length=255)
    website = serializers.URLField()
    about = serializers.CharField()
    pocName = serializers.CharField(max_length=255)
    pocEmail = serializers.EmailField()
    pocAltEmail = serializers.EmailField(required=False, allow_blank=True)
    category = serializers.CharField(max_length=100)
    sector = serializers.CharField(max_length=100)
    pocPhone = serializers.CharField(max_length=20)
    pocAltPhone = serializers.CharField(max_length=20, required=False, allow_blank=True)


class StudentSerializer(serializers.ModelSerializer):
    """Serializer for Student model"""
    
    class Meta:
        model = Student
        fields = '__all__'
        extra_kwargs = {
            'password': {'write_only': True}
        }


class StudentContactSerializer(serializers.Serializer):
    """Serializer for updating student contact details"""
    name = serializers.CharField(required=False)
    rollNo = serializers.CharField(required=False, source='roll_no')
    dob = serializers.DateField(required=False)
    contactNo = serializers.CharField(required=False, source='contact_no')
    altContactNo = serializers.CharField(required=False, allow_blank=True, source='alt_contact_no')
    instituteEmail = serializers.EmailField(required=False, source='institute_email')
    personalEmail = serializers.EmailField(required=False, source='personal_email')
    currentAddress = serializers.CharField(required=False, allow_blank=True, source='current_address')
    currentPincode = serializers.CharField(required=False, allow_blank=True, source='current_pincode')
    permAddress = serializers.CharField(required=False, allow_blank=True, source='perm_address')
    permPincode = serializers.CharField(required=False, allow_blank=True, source='perm_pincode')


class StudentAcademicSerializer(serializers.Serializer):
    """Serializer for updating student academic details"""
    program = serializers.CharField(required=False)
    department = serializers.CharField(required=False)
    minor = serializers.CharField(required=False, allow_blank=True)
    yearOfAdmission = serializers.CharField(required=False, source='year_of_admission')
    yearOfGraduation = serializers.CharField(required=False, source='year_of_graduation')
    cgpa = serializers.DecimalField(max_digits=4, decimal_places=2, required=False)
    school10th = serializers.CharField(required=False, source='school_10th')
    board10th = serializers.CharField(required=False, source='board_10th')
    percentage10th = serializers.DecimalField(max_digits=5, decimal_places=2, required=False, source='percentage_10th')
    yearOfPassing10th = serializers.CharField(required=False, source='year_of_passing_10th')
    school12th = serializers.CharField(required=False, source='school_12th')
    board12th = serializers.CharField(required=False, source='board_12th')
    percentage12th = serializers.DecimalField(max_digits=5, decimal_places=2, required=False, source='percentage_12th')
    yearOfPassing12th = serializers.CharField(required=False, source='year_of_passing_12th')


class JobSerializer(serializers.ModelSerializer):
    """Serializer for Job model"""
    company_name = serializers.CharField(source='recruiter.company_name', read_only=True)
    
    class Meta:
        model = Job
        fields = '__all__'


class JobDescriptionSerializer(serializers.Serializer):
    """Serializer for updating job description"""
    jobRole = serializers.CharField(required=False, source='job_role')
    jobDesignation = serializers.CharField(required=False, source='job_designation')
    jobDescription = serializers.CharField(required=False, source='job_description')
    jobLocation = serializers.CharField(required=False, source='job_location')
    bondType = serializers.CharField(required=False, source='bond_type')
    joiningDate = serializers.DateField(required=False, source='joining_date')
    expectedNumberOfHires = serializers.IntegerField(required=False, source='expected_number_of_hires')
    numberOfWorkingWeekdays = serializers.IntegerField(required=False, source='number_of_working_weekdays')
    recruiterId = serializers.CharField(required=False)


class EligibilitySerializer(serializers.Serializer):
    """Serializer for eligibility criteria"""
    programs = serializers.ListField(required=False)
    branches = serializers.ListField(required=False)
    cpi = serializers.CharField(required=False, allow_blank=True)
    backlogsAllowed = serializers.CharField(required=False, source='backlogs_allowed')
    olderBatchAllowed = serializers.CharField(required=False, source='older_batch_allowed')
    otherCriteria = serializers.CharField(required=False, allow_blank=True, source='other_criteria')


class PackageSerializer(serializers.Serializer):
    """Serializer for package details"""
    packages = serializers.JSONField()


class SelectionProcessSerializer(serializers.Serializer):
    """Serializer for selection process"""
    applicationDeadline = serializers.DateField(required=False, source='application_deadline')
    ppt = serializers.CharField(required=False)
    pptDate = serializers.DateField(required=False, source='ppt_date')
    resumeShortlisting = serializers.CharField(required=False, source='resume_shortlisting')
    resumeShortlistingDate = serializers.DateField(required=False, source='resume_shortlisting_date')
    writtenTest = serializers.CharField(required=False, source='written_test')
    testTypes = serializers.JSONField(required=False, source='test_types')
    testDescription = serializers.CharField(required=False, allow_blank=True, source='test_description')
    groupDiscussion = serializers.CharField(required=False, source='group_discussion')
    interview = serializers.CharField(required=False)
    interviewTypes = serializers.JSONField(required=False, source='interview_types')
    interviewDescription = serializers.CharField(required=False, allow_blank=True, source='interview_description')
    rounds = serializers.CharField(required=False)


class ApplicationSerializer(serializers.ModelSerializer):
    """Serializer for Application model"""
    studentName = serializers.CharField(source='student.name', read_only=True)
    role = serializers.CharField(source='job.job_role', read_only=True)
    program = serializers.CharField(source='student.program', read_only=True)
    branch = serializers.CharField(source='student.department', read_only=True)
    cpi = serializers.DecimalField(source='student.cgpa', max_digits=4, decimal_places=2, read_only=True)
    appliedDate = serializers.DateField(source='applied_date', read_only=True)
    
    class Meta:
        model = Application
        fields = ['id', 'studentName', 'role', 'program', 'branch', 'cpi', 'appliedDate', 'status']


class LoginSerializer(serializers.Serializer):
    """Serializer for login"""
    userid = serializers.CharField()
    password = serializers.CharField()