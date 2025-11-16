 const request = require('supertest');
 const express = require('express');

const TOKEN = '15187128c844266749100f1780f66055bacf32f0bd2cba0a511063a8827578ff';

(async () => {
    try {
        const getUsers = await request(`https://gorest.co.in`)
            .get('/public/v2/users')
            .expect(200);   
        
        console.log('First user from DB:', getUsers.body[0]);
        const firstUserId = getUsers.body[0].id 


        const newUserRequest = await request ('https://gorest.co.in')
            .post(`/public/v2/users`)
            .send({
                name: 'John Doe',
                email: `john.doe.${Date.now()}@example.com`, 
                gender: 'male',
                status: 'active'
            })
            .set('Authorization', `Bearer ${TOKEN}`)
            .set('Accept', 'application/json')
            .expect(201)
        const newUserId = newUserRequest.body.id;
        console.log('Created User ID:', newUserId)

        const updateUserRequest = await request ('https://gorest.co.in')
            .put(`/public/v2/users/${newUserId}`)
            .send({
                name: 'Illia Kolesnikov',
                email: `illia.k.${Date.now()}@example.com`, 
                gender: 'male',
                status: 'active'
            })
            .set('Authorization', `Bearer ${TOKEN}`)
            .set('Accept', 'application/json')
            .expect(200)
        console.log('Created User ID:', updateUserRequest.body)


        await request ('https://gorest.co.in')
            .delete(`/public/v2/users/${newUserId}`)
            .set('Authorization', `Bearer ${TOKEN}`)
            .expect(204)
        console.log(`New User ${newUserId} deleted successfully.`);
        console.log(`-----END USERS TESTING-----NEXT ARE POSTS-----\n`);

        const getPosts = await request(`https://gorest.co.in`)
            .get(`/public/v2/users/${firstUserId}/posts`)
            .expect(200);   
        console.log('Posts of the first user from DB:', getPosts.body);


        const newUserPost = await request ('https://gorest.co.in')
            .post(`/public/v2/users/${firstUserId}/posts`)
            .send({
                title: 'New Post',
                body: `Body of the new Post`, 
            })
            .set('Authorization', `Bearer ${TOKEN}`)
            .set('Accept', 'application/json')
            .expect(201)
        console.log('Successfully Created NEW User Post:', newUserPost.body)   
        console.log(`-----END POSTS TESTING-----NEXT ARE TODOS-----\n`);

        const getTodos = await request(`https://gorest.co.in`)
            .get(`/public/v2/users/${firstUserId}/todos`)
            .expect(200);   
        console.log('Todos of the first user from DB:', getTodos.body[0]);

        const newUserTodo = await request ('https://gorest.co.in')
            .post(`/public/v2/users/${firstUserId}/todos`)
            .send({
                title: `New Todo`, 
                due_on: `2025-12-08T00:00:00.000+05:30`, 
                status: `pending`
            })
            .set('Authorization', `Bearer ${TOKEN}`)
            .set('Accept', 'application/json')
            .expect(201)
        console.log('Successfully Created NEW User Todos:', newUserTodo.body) 
        console.log(`-----END TESTING-----`);

} catch (error) {
        console.error(error);
    }
})()