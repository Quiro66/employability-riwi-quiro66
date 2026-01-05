import { DataSource } from 'typeorm';
import { Role } from '../../users/entities/role.entity';
import { User } from '../../users/entities/user.entity';
import { Vacancy } from '../../vacancies/entities/vacancy.entity';
import { Application } from '../../applications/entities/application.entity';
import { config } from 'dotenv';
import * as bcrypt from 'bcrypt';

config();

const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5433', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'job_platform',
    entities: [Role, User, Vacancy, Application],
    synchronize: false,
});

async function seed() {
    await dataSource.initialize();
    console.log('Database connected for seeding');

    const roleRepository = dataSource.getRepository(Role);
    const userRepository = dataSource.getRepository(User);

    // 1. Seed Roles
    const roles = [
        { name: 'coder', description: 'User who can apply for vacancies' },
        { name: 'agente', description: 'Agent who can also apply for vacancies' },
        { name: 'gestor', description: 'User who manages vacancies' },
        { name: 'admin', description: 'System administrator' },
    ];

    const roleMap = new Map<string, Role>();

    for (const roleData of roles) {
        let role = await roleRepository.findOne({
            where: { name: roleData.name },
        });

        if (!role) {
            role = roleRepository.create(roleData);
            await roleRepository.save(role);
            console.log(`Role ${roleData.name} created`);
        } else {
            console.log(`Role ${roleData.name} already exists`);
        }
        roleMap.set(roleData.name, role);
    }

    // 2. Seed Users
    const users = [
        {
            email: 'admin@jobplatform.com',
            password: 'AdminPass123',
            fullName: 'System Administrator',
            role: 'admin',
        },
        {
            email: 'gestor@jobplatform.com',
            password: 'GestorPass123',
            fullName: 'Vacancy Manager',
            role: 'gestor',
        },
        {
            email: 'coder@jobplatform.com',
            password: 'CoderPass123',
            fullName: 'John Coder',
            role: 'coder',
        },
    ];

    // Add extra users
    for (let i = 1; i <= 5; i++) {
        users.push({
            email: `coder${i}@test.com`,
            password: 'Password123',
            fullName: `Test Coder ${i}`,
            role: 'coder',
        });
    }

    for (let i = 1; i <= 2; i++) {
        users.push({
            email: `gestor${i}@test.com`,
            password: 'Password123',
            fullName: `Test Gestor ${i}`,
            role: 'gestor',
        });
    }

    const userMap = new Map<string, User>();

    for (const userData of users) {
        const existingUser = await userRepository.findOne({
            where: { email: userData.email },
        });

        if (!existingUser) {
            const hashedPassword = await bcrypt.hash(userData.password, 10);
            const user = userRepository.create({
                email: userData.email,
                password: hashedPassword,
                fullName: userData.fullName,
                role: roleMap.get(userData.role),
            });
            await userRepository.save(user);
            console.log(`User ${userData.email} created`);
            userMap.set(userData.email, user);
        } else {
            console.log(`User ${userData.email} already exists`);
            userMap.set(userData.email, existingUser);
        }
    }

    // 3. Seed Vacancies (Need Vacancy entity import)
    // Dynamic import to avoid circular dependency issues if any, or just standard import
    // Assuming Vacancy entity is available. Let's add it to imports at top.

    // ... (rest of the logic will be added via separate chunks or I need to update imports first)


    // 3. Seed Vacancies
    const vacancyRepository = dataSource.getRepository(Vacancy);
    const applicationRepository = dataSource.getRepository(Application);

    const vacanciesData = [
        // Active & Empty
        { title: 'Frontend Developer', description: 'Develop modern web interfaces', company: 'Tech Inc', location: 'Remote', salary: 3000, maxSlots: 5, isActive: true, technologies: 'React, Vue', seniority: 'Junior', softSkills: 'Communication', modality: 'remote' },
        { title: 'Backend Developer', description: 'Build scalable APIs', company: 'Soft Corp', location: 'Onsite', salary: 4000, maxSlots: 3, isActive: true, technologies: 'Node.js, NestJS', seniority: 'Mid', softSkills: 'Teamwork', modality: 'onsite' },
        { title: 'Fullstack Engineer', description: 'Work on both client and server side', company: 'Web Solutions', location: 'Hybrid', salary: 5000, maxSlots: 2, isActive: true, technologies: 'React, Node.js', seniority: 'Senior', softSkills: 'Leadership', modality: 'hybrid' },
        { title: 'DevOps Engineer', description: 'Manage cloud infrastructure', company: 'Cloud Systems', location: 'Remote', salary: 6000, maxSlots: 4, isActive: true, technologies: 'AWS, Docker', seniority: 'Senior', softSkills: 'Problem Solving', modality: 'remote' },
        { title: 'QA Engineer', description: 'Ensure software quality', company: 'Quality First', location: 'Remote', salary: 3500, maxSlots: 5, isActive: true, technologies: 'Jest, Cypress', seniority: 'Mid', softSkills: 'Detail Oriented', modality: 'remote' },
        // Active & Full (will fill later)
        { title: 'Data Scientist', description: 'Analyze complex datasets', company: 'Data AI', location: 'Remote', salary: 7000, maxSlots: 1, isActive: true, technologies: 'Python, Pandas', seniority: 'Senior', softSkills: 'Analysis', modality: 'remote' },
        { title: 'Mobile Developer', description: 'Create mobile applications', company: 'App World', location: 'Hybrid', salary: 4500, maxSlots: 1, isActive: true, technologies: 'Flutter, Dart', seniority: 'Mid', softSkills: 'Creativity', modality: 'hybrid' },
        { title: 'UI/UX Designer', description: 'Design user experiences', company: 'Design Studio', location: 'Remote', salary: 4000, maxSlots: 1, isActive: true, technologies: 'Figma, Adobe XD', seniority: 'Mid', softSkills: 'Empathy', modality: 'remote' },
        // Inactive
        { title: 'Legacy Maintainer', description: 'Maintain legacy systems', company: 'Old Corp', location: 'Onsite', salary: 2500, maxSlots: 1, isActive: false, technologies: 'Cobol', seniority: 'Senior', softSkills: 'Patience', modality: 'onsite' },
        { title: 'Intern', description: 'Learn and grow', company: 'StartUp', location: 'Remote', salary: 1000, maxSlots: 10, isActive: false, technologies: 'HTML, CSS', seniority: 'Trainee', softSkills: 'Learning', modality: 'remote' },
    ];

    const vacancyMap = new Map<string, Vacancy>();

    for (const vData of vacanciesData) {
        let vacancy = await vacancyRepository.findOne({ where: { title: vData.title } });
        if (!vacancy) {
            vacancy = vacancyRepository.create(vData);
            await vacancyRepository.save(vacancy);
            console.log(`Vacancy ${vData.title} created`);
        }
        vacancyMap.set(vData.title, vacancy);
    }

    // 4. Seed Applications
    // Fill the 'Full' vacancies
    const fullVacancies = ['Data Scientist', 'Mobile Developer', 'UI/UX Designer'];
    const coders = Array.from(userMap.values()).filter(u => u.role.name === 'coder');

    for (const title of fullVacancies) {
        const vacancy = vacancyMap.get(title);
        if (vacancy && coders.length > 0) {
            // Apply with first coder to fill it (maxSlots=1)
            const coder = coders[0];
            const exists = await applicationRepository.findOne({ where: { user: { id: coder.id }, vacancy: { id: vacancy.id } } });
            if (!exists) {
                const app = applicationRepository.create({ user: coder, vacancy });
                await applicationRepository.save(app);
                console.log(`Application created: ${coder.email} -> ${vacancy.title}`);
            }
        }
    }

    // Random applications for other vacancies
    const otherVacancies = vacanciesData.filter(v => !fullVacancies.includes(v.title) && v.isActive);

    for (const coder of coders) {
        // Each coder applies to 0-2 random vacancies
        const numApps = Math.floor(Math.random() * 3);
        const shuffled = otherVacancies.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, numApps);

        for (const vData of selected) {
            const vacancy = vacancyMap.get(vData.title);
            if (!vacancy) continue;

            const exists = await applicationRepository.findOne({ where: { user: { id: coder.id }, vacancy: { id: vacancy.id } } });

            // Check slots manually here just in case, though we know they have slots
            const count = await applicationRepository.count({ where: { vacancy: { id: vacancy.id } } });

            if (!exists && count < vacancy.maxSlots) {
                const app = applicationRepository.create({ user: coder, vacancy });
                await applicationRepository.save(app);
                console.log(`Application created: ${coder.email} -> ${vacancy.title}`);
            }
        }
    }

    await dataSource.destroy();
    console.log('Seeding completed');
}

seed().catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
});
