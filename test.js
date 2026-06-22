import { createUser, findUserByEmail, findUserById } from "./src/repositories/auth.repositories.js";
import { register,login, getProfile } from "./src/services/auth.services.js";
try {
    // const result = await findUserByEmail('den@email.com');
    // const result = await createUser('Den', 'den@email.com','38fsjls3');
    // const result = await findUserById('0190ba76-8b9e-4201-af55-43d138d59adf');
    // const result = await register('  Den', 'den@Amazon.com', 'aasdasdasdassd');
    // const result = await login('den@Amazon.com', 'aasdasdasdassd');
    const result = await getProfile('72e62344-94df-4528-b572-216a190dc38d')
    console.log('Test is successful!');
    console.log(result);
} catch (error) {
    console.error('Error:', error.message);
} finally {
    process.exit();
}