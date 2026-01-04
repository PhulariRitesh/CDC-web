from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from .models import Recruiter, Student, Job, Application
from .serializers import *
import random
import string



@api_view(['POST'])
def login_view(request):
    """Login view for both recruiters and students"""
    serializer = LoginSerializer(data=request.data)
    
    if not serializer.is_valid():
        return Response({
            'success': False,
            'message': 'Invalid data'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    userid = serializer.validated_data['userid']
    password = serializer.validated_data['password']
    
    # Check recruiters
    try:
        recruiter = Recruiter.objects.get(userid=userid, password=password)
        return Response({
            'success': True,
            'message': 'Login successful',
            'token': f'fake-jwt-token-{recruiter.id}',
            'userType': 'recruiter',
            'userId': str(recruiter.id),
            'companyName': recruiter.company_name
        })
    except Recruiter.DoesNotExist:
        pass
    
    # Check students
    try:
        student = Student.objects.get(userid=userid, password=password)
        return Response({
            'success': True,
            'message': 'Login successful',
            'token': f'fake-jwt-token-{student.id}',
            'userType': 'student',
            'userId': str(student.id),
            'name': student.name
        })
    except Student.DoesNotExist:
        pass
    
    return Response({
        'success': False,
        'message': 'Invalid credentials'
    }, status=status.HTTP_401_UNAUTHORIZED)


# ==================== RECRUITER VIEWS ====================

@api_view(['POST'])
def recruiter_signup(request):
    """Recruiter signup"""
    serializer = RecruiterSignupSerializer(data=request.data)
    
    if not serializer.is_valid():
        return Response({
            'success': False,
            'message': 'Invalid data',
            'errors': serializer.errors
        }, status=status.HTTP_400_BAD_REQUEST)
    
    data = serializer.validated_data
    
    # Check if email already exists
    if Recruiter.objects.filter(poc_email=data['pocEmail']).exists():
        return Response({
            'success': False,
            'message': 'Company with this email already exists'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    # Generate userid and password
    userid = data['pocEmail'].split('@')[0]
    password = 'temp' + ''.join(random.choices(string.ascii_lowercase + string.digits, k=8))
    
    # Create recruiter
    recruiter = Recruiter.objects.create(
        userid=userid,
        password=password,
        company_name=data['companyName'],
        website=data['website'],
        about=data['about'],
        category=data['category'],
        sector=data['sector'],
        poc_name=data['pocName'],
        poc_email=data['pocEmail'],
        poc_phone=data['pocPhone'],
        poc_alt_email=data.get('pocAltEmail', ''),
        poc_alt_phone=data.get('pocAltPhone', '')
    )
    
    return Response({
        'success': True,
        'message': 'Application submitted successfully! You will receive login credentials within 24 hours.',
        'credentials': {
            'userid': userid,
            'password': password
        }
    })


@api_view(['GET'])
def get_recruiter_profile(request, id):
    """Get recruiter profile"""
    recruiter = get_object_or_404(Recruiter, id=id)
    serializer = RecruiterSerializer(recruiter)
    
    return Response({
        'success': True,
        'data': serializer.data
    })


@api_view(['PUT'])
def update_recruiter_profile(request, id):
    """Update recruiter profile"""
    recruiter = get_object_or_404(Recruiter, id=id)
    
    # Update fields
    for key, value in request.data.items():
        if hasattr(recruiter, key):
            setattr(recruiter, key, value)
    
    recruiter.save()
    serializer = RecruiterSerializer(recruiter)
    
    return Response({
        'success': True,
        'message': 'Profile updated successfully',
        'data': serializer.data
    })


@api_view(['PUT'])
def update_poc(request, id):
    """Update POC details"""
    recruiter = get_object_or_404(Recruiter, id=id)
    
    recruiter.poc_name = request.data.get('pocName', recruiter.poc_name)
    recruiter.poc_email = request.data.get('pocEmail', recruiter.poc_email)
    recruiter.poc_phone = request.data.get('pocPhone', recruiter.poc_phone)
    recruiter.poc_designation = request.data.get('pocDesignation', recruiter.poc_designation)
    
    recruiter.save()
    serializer = RecruiterSerializer(recruiter)
    
    return Response({
        'success': True,
        'message': 'POC details updated successfully',
        'data': serializer.data
    })


@api_view(['POST'])
def create_job(request):
    """Create new job"""
    recruiter_id = request.data.get('recruiterId')
    recruiter = get_object_or_404(Recruiter, id=recruiter_id)
    
    job = Job.objects.create(
        recruiter=recruiter,
        packages={
            'BTech': {'ctc': '', 'description': ''},
            'MTech': {'ctc': '', 'description': ''},
            'PHD': {'ctc': '', 'description': ''}
        }
    )
    
    serializer = JobSerializer(job)
    
    return Response({
        'success': True,
        'message': 'Job created successfully',
        'jobId': str(job.id),
        'data': serializer.data
    })


@api_view(['POST'])
def update_job_description(request, jobid):
    """Update job description"""
    job = get_object_or_404(Job, id=jobid)
    serializer = JobDescriptionSerializer(data=request.data)
    
    if serializer.is_valid():
        # Update job fields
        for attr, value in serializer.validated_data.items():
            if attr != 'recruiterId':
                setattr(job, attr, value)
        
        job.save()
        
        return Response({
            'success': True,
            'message': 'Job description updated successfully',
            'data': JobSerializer(job).data
        })
    
    return Response({
        'success': False,
        'message': 'Invalid data',
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
def update_eligibility(request, jobid):
    """Update eligibility criteria"""
    job = get_object_or_404(Job, id=jobid)
    serializer = EligibilitySerializer(data=request.data)
    
    if serializer.is_valid():
        for attr, value in serializer.validated_data.items():
            setattr(job, attr, value)
        
        job.save()
        
        return Response({
            'success': True,
            'message': 'Eligibility criteria updated successfully',
            'data': JobSerializer(job).data
        })
    
    return Response({
        'success': False,
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
def update_package(request, jobid):
    """Update package details"""
    job = get_object_or_404(Job, id=jobid)
    serializer = PackageSerializer(data=request.data)
    
    if serializer.is_valid():
        job.packages = serializer.validated_data['packages']
        job.save()
        
        return Response({
            'success': True,
            'message': 'Package details updated successfully',
            'data': JobSerializer(job).data
        })
    
    return Response({
        'success': False,
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
def update_selection_process(request, jobid):
    """Update selection process"""
    job = get_object_or_404(Job, id=jobid)
    serializer = SelectionProcessSerializer(data=request.data)
    
    if serializer.is_valid():
        for attr, value in serializer.validated_data.items():
            setattr(job, attr, value)
        
        job.save()
        
        return Response({
            'success': True,
            'message': 'Selection process updated successfully',
            'data': JobSerializer(job).data
        })
    
    return Response({
        'success': False,
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def get_recruiter_jobs(request, recruiter_id):
    """Get all jobs by recruiter"""
    jobs = Job.objects.filter(recruiter_id=recruiter_id)
    serializer = JobSerializer(jobs, many=True)
    
    return Response({
        'success': True,
        'data': serializer.data
    })


@api_view(['GET'])
def get_recruiter_applications(request, recruiter_id):
    """Get all applications for recruiter's jobs"""
    jobs = Job.objects.filter(recruiter_id=recruiter_id)
    applications = Application.objects.filter(job__in=jobs)
    serializer = ApplicationSerializer(applications, many=True)
    
    return Response({
        'success': True,
        'data': serializer.data
    })


# ==================== STUDENT VIEWS ====================

@api_view(['GET'])
def get_student_profile(request, id):
    """Get student profile"""
    student = get_object_or_404(Student, id=id)
    serializer = StudentSerializer(student)
    
    return Response({
        'success': True,
        'data': serializer.data
    })


@api_view(['PUT'])
def update_student_contact(request, id):
    """Update student contact details"""
    student = get_object_or_404(Student, id=id)
    serializer = StudentContactSerializer(data=request.data)
    
    if serializer.is_valid():
        for attr, value in serializer.validated_data.items():
            setattr(student, attr, value)
        
        student.save()
        
        return Response({
            'success': True,
            'message': 'Contact details updated successfully',
            'data': StudentSerializer(student).data
        })
    
    return Response({
        'success': False,
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['PUT'])
def update_student_academic(request, id):
    """Update student academic details"""
    student = get_object_or_404(Student, id=id)
    serializer = StudentAcademicSerializer(data=request.data)
    
    if serializer.is_valid():
        for attr, value in serializer.validated_data.items():
            setattr(student, attr, value)
        
        student.save()
        
        return Response({
            'success': True,
            'message': 'Academic details updated successfully',
            'data': StudentSerializer(student).data
        })
    
    return Response({
        'success': False,
        'errors': serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def upload_resume(request, id):
    """Upload student resume"""
    student = get_object_or_404(Student, id=id)
    
    if 'resume' not in request.FILES:
        return Response({
            'success': False,
            'message': 'No file uploaded'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    student.resume = request.FILES['resume']
    student.save()
    
    return Response({
        'success': True,
        'message': 'Resume uploaded successfully',
        'filename': student.resume.name
    })


@api_view(['GET'])
def get_all_jobs(request):
    """Get all available jobs"""
    jobs = Job.objects.all()
    serializer = JobSerializer(jobs, many=True)
    
    return Response({
        'success': True,
        'data': serializer.data
    })


@api_view(['POST'])
def apply_to_job(request, jobid):
    """Apply to a job"""
    student_id = request.data.get('studentId')
    
    student = get_object_or_404(Student, id=student_id)
    job = get_object_or_404(Job, id=jobid)
    
    # Check if already applied
    if Application.objects.filter(student=student, job=job).exists():
        return Response({
            'success': False,
            'message': 'Already applied to this job'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    application = Application.objects.create(
        student=student,
        job=job
    )
    
    serializer = ApplicationSerializer(application)
    
    return Response({
        'success': True,
        'message': 'Applied successfully',
        'data': serializer.data
    })


# ==================== UTILITY VIEWS ====================

@api_view(['GET'])
def health_check(request):
    """Health check endpoint"""
    from django.utils import timezone
    
    return Response({
        'status': 'Server is running',
        'timestamp': timezone.now().isoformat()
    })


@api_view(['GET'])
def debug_all(request):
    """Get counts of all data"""
    return Response({
        'recruiters': Recruiter.objects.count(),
        'students': Student.objects.count(),
        'jobs': Job.objects.count(),
        'applications': Application.objects.count()
    })