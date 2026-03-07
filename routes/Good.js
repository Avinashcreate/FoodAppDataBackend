var express = require('express');
var router = express.Router();

/* GET users listing. */
const good = [
      {
        id:"1",
        name:"Chicken Biriyani",
        image:'https://thvnext.bing.com/th/id/OIP.JbBpts8DpTwg1253grV3YAHaHa?w=191&h=191&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
        price:"150"
    },
      {
        id:"2",
        name:"Dosa",
        image:'https://th.bing.com/th/id/OIP.CHqbhf2S2IIT_ii29bCV_QHaEK?w=294&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3',
        price:"30"
    },  {
        id:"3",
        name:" Fry Rise",
        image:'https://thvnext.bing.com/th/id/OIP.PWU14JVOp7Ojogt5UFP_dAHaHa?w=163&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3&ucfimg=1',
        price:"120"
    },  {
        id:"4",
        name:"Paratta",
        image:'https://th.bing.com/th/id/OIP.CyoC98CuZWn1mqCBmN5HNQHaEK?w=159&h=108&c=7&bgcl=d45349&r=0&o=6&cb=12&dpr=1.3&pid=13.1',
        price:"20"
    },  {
        id:"5",
        name:"Burger",
        image:'https://th.bing.com/th/id/OIP.otVxdCIq-uL5I2q_Oz1UggHaGl?w=218&h=192&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        price:"70"
    },  {
        id:"6",
        name:"Shawarma",
        image:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf4hs5Z02zEtTki2G13Pypbk8Aaeik3Wv_lQ&s',
        price:"110"
    },  {
        id:"7",
        name:"Egg Rise",
        image:'https://th.bing.com/th/id/OIP.9WTIIeKbib-RJzS5iEE4wgHaEJ?w=333&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        price:"100"
    },  {
        id:"8",
        name:"Idali",
        image:'https://th.bing.com/th/id/OIP.6SOA8RbIQhoX1xUWsgz5kAHaFE?w=253&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3',
        price:"30"
    },  {
        id:"9",
        name:"Vegetable Shawarma",
        image:'https://th.bing.com/th/id/OIP.QAb3pNMI89EIzYpc_8GTbQHaHa?w=168&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        price:"10"
    },  {
        id:"10",
        name:"Sambar Vada",
        image:'https://th.bing.com/th/id/OIP.HnxL2C45Y72bBsbLZeNENwHaE8?w=258&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        price:"20"
    },{
        id:"11",
        name:"Rise",
        image:'https://th.bing.com/th/id/OIP.fsrmw1yWpTIBS7W3-3XIqgHaEK?w=331&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
        price:"45"
    },{
        id:"12",
        name:"Kizhi Paratta",
        image:"http://localhost:3000/images/Kizhi Paratta.webp",
        price:"150"
    },
    {
        id:"13",
        name:"Lemon Rise",
        image:"http://localhost:3000/images/Kizhi Paratta.webp",
        price:"45"
    },{
         id:"14",
        name:"50 biscuts",
        image:"http://localhost:3000/images/50 busit.jpeg",
        price:"15"
    },{
         id:"14",
        name:"Apple Jusice",
        image:"http://localhost:3000/images/apple jusice.jpeg",
        price:"23"
    },{
           id:"15",
        name:"Dairy Milk Chocolate",
        image:"http://localhost:3000/images/Dairy Mik chocolate.jpeg",
        price:"100"
    },
    {
           id:"16",
        name:" Orange Jusice",
        image:"http://localhost:3000/images/jusice.jpeg",
        price:"30"
    },{
         id:"17",
        name:" Kit Kat Chocolate ",
        image:"http://localhost:3000/images/Kit kat chocolate.jpeg",
        price:"120"
    },{
        
         id:"17",
        name:" Lays ",
        image:"http://localhost:3000/images/lays.jpeg",
        price:"10"
    },{
         id:"17",
        name:" Milk Biscuits ",
        image:"http://localhost:3000/images/milk biscuits.jpeg",
        price:"16"
    },{
         id:"17",
        name:" Milk Biscuits ",
        image:"http://localhost:3000/images/milk biscuits.jpeg",
        price:"16"
    },{
         id:"17",
        name:" Snacks ",
        image:"http://localhost:3000/images/snacks cheap.jpeg",
        price:"55"
    },{
          id:"17",
        name:" Vegetables ",
        image:"http://localhost:3000/images/vegeatble g.jpeg",
        price:"300"
    },
    {
          id:"20",
        name:" GoodDay Biscuts ",
        image:"http://localhost:3000/images/goodday.webp",
        price:"5"
    },{
         id:"21",
        name:" Black Cake ",
        image:"http://localhost:3000/images/Black cake.webp",
        price:"50"
    },{
          id:"22",
        name:" 5 Star Chocolate ",
        image:"http://localhost:3000/images/5 star.webp",
        price:"50"
    },{
        id:"23",
        name:" Chocolate ",
        image:"http://localhost:3000/images/chocolate.webp",
        price:"500"
    },{
        id:"24",
        name:" Vegetable Sandwiches ",
        image:"http://localhost:3000/images/Sandwiches.webp",
        price:"300"
    },
    {
        id:"25",
        name:" Chapti",
        image:"https://th.bing.com/th/id/OIP.tcDvX6kQw-iIUm3AJ5M93AHaFj?w=210&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3",
        price:"20"
    },{
id:"26",
        name:" 7 Up Justice",
        image:"http://localhost:3000/images/7up.webp",
        price:"70"

    }
    ,{
id:"27",
        name:" Ice cream",
        image:"http://localhost:3000/images/icrea.webp",
        price:"70"

    },{
        id:"28",
        name:" Ice cream",
        image:"http://localhost:3000/images/Icean.webp",
        price:"70"

    },{
        id:"29",
        name:"Fish Fry",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHursdRUNaNiTTG1_RatXAjBiG9MHOil1Uiw&s",price:"60"
    }
]
router.get('/', function(req, res, next) {
  res.status(200).json(good);
});

module.exports = router;
