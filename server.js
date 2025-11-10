const http = require('http')
const fs = require('fs')

function readFile(path) {
    let data = fs.readFileSync(path, 'utf-8')
    data = data? JSON.parse(data) : []
    return data
}
const server = http.createServer((req, res) => {
	let method = req.method
	let url = req.url

	if (url == '/register' && method == 'POST') {
		let body = ''
		req.on('data', (chunk) => {
			body = JSON.parse(chunk)
			if (!body.name && !body.password)
				return res.end('Password and username required')

			let users = readFile('./users.json')
			found_user = users.find((el) => el.username == body.username)
			if (found_user)
				return res.end(
					JSON.stringify({
						message: 'User already exist',
					}),
				)
			users.push(body)
			fs.writeFileSync('./users.json', JSON.stringify(users, null, 4))

			res.end(
				JSON.stringify({
					message: "Muvaffaqiyatli ro'yhatdan o'tildi",
					users,
				}),
			)
		})
	} else if (url == '/login' && method == 'POST') {
		let body = ''
		req.on('data', (chunk) => {
			body = JSON.parse(chunk)
			if (!body.name && !body.password)
				return res.end('Password and username required')
			let users = readFile('./users.json')
			
			found_user = users.find((el) => el.username == body.username)
			console.log(found_user, body)
			if (!found_user) return res.end('User does not exists')
			if (found_user.password !== body.password)
				return res.end('Wrong password')
			res.end(
				JSON.stringify({
					message: 'Success',
					user: found_user,
				}),
			)
		})
	} else if (url == '/users' && method == 'PUT') {
		req.on('data', (chunk) => {
			chunk = JSON.parse(chunk)
			if (!chunk.username) return res.end('Username Required')

			if (!chunk.password) return res.end('Password required')
			let users = readFile('./users.json')

			found_user = users.find((el) => el.username == chunk.username)
            if(!found_user) return res.end("User not found")
            found_user.password = chunk.password 
            fs.writeFileSync('./users.json', JSON.stringify(users, null, 4))

            res.end(JSON.stringify({
                message: "Successfully updates",
                data: found_user
            }))
		})
	}
})

server.listen(3000, () =>
	console.log('This server is working on http://localhost:3000'),
)
