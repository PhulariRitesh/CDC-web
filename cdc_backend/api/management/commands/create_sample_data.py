from django.core.management.base import BaseCommand
from api.models import Recruiter, Student, Job, Application
from datetime import date

class Command(BaseCommand):
    help = 'Creates sample data for testing'

    def handle(self, *args, **kwargs):
        # Clear existing data
        Application.objects.all().delete()
        Job.objects.all().delete()
        Recruiter.objects.all().delete()
        Student.objects.all().delete()
        
        self.stdout.write('Creating sample data...')
        
        # Create Recruiter
        recruiter = Recruiter.objects.create(
            userid='admin',
            password='admin123',
            company_name='Google Inc',
            website='https://www.google.com',
            about='Leading technology company focused on search, advertising, and cloud computing',
            category='Public Limited',
            sector='Information Technology',
            poc_name='John Doe',
            poc_email='john@google.com',
            poc_phone='1234567890',
            poc_alt_email='',
            poc_alt_phone='',
            poc_designation='HR Manager'
        )
        self.stdout.write(self.style.SUCCESS(f'✓ Created recruiter: {recruiter.company_name}'))
        
        # Create Student
        student = Student.objects.create(
            userid='student',
            password='student123',
            name='Praisy',
            roll_no='2021001',
            dob=date(2003, 5, 15),
            contact_no='9876543210',
            alt_contact_no='9876543211',
            institute_email='praisy@iitgoa.ac.in',
            personal_email='praisy@gmail.com',
            current_address='123 Student Hostel, IIT Goa',
            current_pincode='403401',
            perm_address='456 Home Town, Kerala',
            perm_pincode='403402',
            program='BTech',
            department='Computer Science',
            minor='Mathematics',
            year_of_admission='2021',
            year_of_graduation='2025',
            cgpa=9.8,
            school_10th='ABC High School',
            board_10th='CBSE',
            percentage_10th=95.0,
            year_of_passing_10th='2019',
            school_12th='XYZ Senior Secondary',
            board_12th='CBSE',
            percentage_12th=96.0,
            year_of_passing_12th='2021'
        )
        self.stdout.write(self.style.SUCCESS(f'✓ Created student: {student.name}'))
        
        # Create Job
        job = Job.objects.create(
            recruiter=recruiter,
            job_role='Software Developer',
            job_designation='SDE-1',
            job_description='Develop and maintain software applications using modern technologies',
            job_location='Bangalore',
            bond_type='No',
            joining_date=date(2025, 7, 1),
            expected_number_of_hires=10,
            number_of_working_weekdays=5,
            programs=['BTech', 'MTech'],
            branches=['Computer Science', 'Mathematics and Computing'],
            cpi='7.0',
            backlogs_allowed='No',
            older_batch_allowed='No',
            other_criteria='',
            packages={
                'BTech': {'ctc': '15 LPA', 'description': 'Base + Bonus'},
                'MTech': {'ctc': '18 LPA', 'description': 'Base + Bonus + RSU'},
                'PHD': {'ctc': '20 LPA', 'description': 'Base + Bonus + RSU'}
            },
            application_deadline=date(2025, 2, 28),
            ppt='Yes',
            ppt_date=date(2025, 3, 1),
            resume_shortlisting='Yes',
            resume_shortlisting_date=date(2025, 3, 5),
            written_test='Yes',
            test_types={'technical': True, 'aptitude': True, 'caseStudy': False, 'others': False},
            test_description='Technical and aptitude test',
            group_discussion='No',
            interview='Yes',
            interview_types={'technical': True, 'aptitude': False, 'hr': True, 'others': False},
            interview_description='Technical and HR rounds',
            rounds='2'
        )
        self.stdout.write(self.style.SUCCESS(f'✓ Created job: {job.job_role} at {job.recruiter.company_name}'))
        
        # Create Application
        application = Application.objects.create(
            student=student,
            job=job,
            status='Applied'
        )
        self.stdout.write(self.style.SUCCESS(f'✓ Created application: {student.name} applied to {job.job_role}'))
        
        self.stdout.write(self.style.SUCCESS('\n✅ Sample data created successfully!'))
        self.stdout.write(self.style.SUCCESS('\n🔐 Test Credentials:'))
        self.stdout.write(self.style.SUCCESS('   Recruiter: userid=admin, password=admin123'))
        self.stdout.write(self.style.SUCCESS('   Student: userid=student, password=student123'))