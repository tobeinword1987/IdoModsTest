# Shop

NodeJs, Mongo

## cd to the root path of the project

## Build image

docker build -t idoselltest-api-server .  

## Run containers

docker compose up

## Use API


- After service started, 2 containers will start running: mongo and api-server.

- Database will be once filled with the existing orders, which are got by external REST API
- Every X minut(time delay is set in .env file), old orders are updated and new orders are inserted to the DB
- You can use following endpoints:

1) http://localhost:8000/orders/:orderId (to get order)
2) https://localhost:8000/orders (to get all orders)
3) https://localhost:8000/orders?minWorth=x&maxWorth=y (there are available 2 query parameters, to get orders mith the price in "from - to" interval)


## For getting .csv reports from browser

Please use this endpoint with the query parameter apiKey. It is hashed and allows making requests from browser without using headers: http://localhost:8000/orders?minWorth=x&maxWorth=y&apiKey=97e3389720a6aacb5dc0025df36ae6be

## SWAGGER API

http://localhost:8000/api-docs
