# Shop

NodeJs, Mongo

## cd to the root path of the project

## Create .env file and fill it the values from .env.example

## Build image

docker build -t idoselltest-api-server .  

## Run containers

docker compose up

## Use API

<ul>
<li>After service started, 2 containers will start running: mongo and api-server.</li>
<li>Database will be once fullfilled with the existing orders, which are got by external REST API</li>
<li>Every X minut(time delay is set in .env file), old orders are updated and new orders are inserted to the DB</li>
<li>You can use next endpoints:
<ol>
<li>http://localhost:8000/orders/:orderId (to get order)</li>
<li>https://localhost:8000/orders (to get all orders)</li>
<li>https://localhost:8000/orders?minWorth=x&maxWorth=y (there are available 2 query parameters, to get orders mith the price in "from - to" interval)</li>
</ol>
</li>
</ul>

## For getting .csv reports from browser

Please use this endpoint, with the query parameter apiKey. It is hashed and allows making requests from browser without using headers: https://localhost:8000/orders?minWorth=x&maxWorth=y&apiKey=haskedApiKey
