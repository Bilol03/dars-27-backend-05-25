const http = require('http')
const fs = require('fs')
const server = http.createServer((req, res) => {
	let method = req.method
	let url = req.url

	if (url == '/register' && method == 'POST') {
		let body = ''
		req.on('data', (chunk) => {
			body = JSON.parse(chunk)
			if (!body.name && !body.password)
				return res.end('Password and username required')
            let users = fs.readFileSync('./users.json', 'utf-8')
            users = users ? JSON.parse(users) : []
            found_user = users.find(el => el.name == body.name)
            if(found_user) return res.end(JSON.stringify({
                message: "User already exist"
            }))
            users.push(body)
            fs.writeFileSync('./users.json', JSON.stringify(users, null, 4))

            res.end(JSON.stringify({
                message: "Muvaffaqiyatli ro'yhatdan o'tildi",
                users
            }))
		})
	}
})

server.listen(3000, () =>
	console.log('This server is working on http://localhost:3000'),
)
