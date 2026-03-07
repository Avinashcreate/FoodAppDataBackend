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
        image:"https://th.bing.com/th/id/OIP.tvbkaaFSud1yVfIcfTKrAgHaGN?w=199&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"150"
    },
    {
        id:"13",
        name:"Lemon Rise",
        image:"https://th.bing.com/th/id/OIP.GKszrzNF55RqnHNMzvi72gHaHa?w=177&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"45"
    },{
         id:"14",
        name:"50 biscuts",
        image:"https://th.bing.com/th/id/OIP.FDRPLjK6U39-tvDdxXiHJAHaHa?w=180&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"15"
    },{
         id:"14",
        name:"Apple Jusice",
        image:"https://th.bing.com/th/id/OIP.-2hSY3oxMI__uc8t2yDaYwHaHx?w=165&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"23"
    },{
           id:"15",
        name:"Dairy Milk Chocolate",
        image:"https://th.bing.com/th/id/OIP.5nxWH5jOTc6ZZhR4WrEIzgHaHa?w=196&h=196&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"100"
    },
    {
           id:"16",
        name:" Orange Jusice",
        image:"https://th.bing.com/th/id/OIP.E0liK6RGIl6JgEDWhF9_0QHaFa?w=246&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"30"
    },{
         id:"17",
        name:" Kit Kat Chocolate ",
        image:"https://th.bing.com/th/id/OIP.C-nRlWa0ezPv4GLrjEix3gHaFS?w=278&h=199&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"120"
    },{
        
         id:"17",
        name:" Lays ",
        image:"https://th.bing.com/th/id/OIP.vuxaTuKSL4AsrOcVz_92aQHaHW?w=196&h=195&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"10"
    },{
         id:"17",
        name:" Milk Biscuits ",
        image:"https://th.bing.com/th/id/OIP.th11Ok6v-4aSM4Ea7jaFKwHaHa?w=170&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"16"
    },{
         id:"17",
        name:" Munch Chocolate ",
        image:"https://th.bing.com/th/id/OIP.Tbhi11j7OCXT_E-gwN6ADQHaHa?w=200&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"16"
    },{
         id:"17",
        name:" Snacks ",
        image:"https://th.bing.com/th/id/OIP.TDY67T4D35g7A2rTE1INsAHaFW?w=233&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"55"
    },{
          id:"17",
        name:" Vegetables ",
        image:"https://th.bing.com/th/id/OIP.r7L6ITTGEtR3RB4-hqrKSwHaF7?w=205&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"300"
    },
    {
          id:"20",
        name:" GoodDay Biscuts ",
        image:"https://th.bing.com/th/id/OIP.j8QmDAo7O_TpKCvSRVM7kwHaD7?w=311&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"5"
    },{
         id:"21",
        name:" Black Cake ",
        image:"https://th.bing.com/th/id/OIP.ONyXb6wXu2YPebjVvcvH0QHaGY?w=197&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"50"
    },{
          id:"22",
        name:" 5 Star Chocolate ",
        image:"https://th.bing.com/th/id/OIP.WvhAsvx-fAagVgdGpEWQhQHaDR?w=319&h=154&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"50"
    },{
        id:"23",
        name:" Chocolate ",
        image:"https://th.bing.com/th/id/OIP.xiiapGsGTbrQ-J_FvGGbGwHaHa?w=174&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"500"
    },{
        id:"24",
        name:" Vegetable Sandwiches ",
        image:"https://th.bing.com/th/id/OIP.GSrB1QTKQdMIt5DvqBZgtwHaFW?w=258&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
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
        image:"https://th.bing.com/th/id/OIP.S14ynEg5BVEdSPwiupB4bgHaGu?w=196&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"70"

    }
    ,{
id:"27",
        name:" Ice cream",
        image:"https://th.bing.com/th/id/OIP.favopAjV16tXOcghKBADiAHaHa?w=182&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"70"

    },{
        id:"28",
        name:" Ice cream",
        image:"https://th.bing.com/th/id/OIP.Tqne_6K6hU8svHOIeAvkpAHaEo?w=264&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        price:"70"

    },{
        id:"29",
        name:"Fish Fry",image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHursdRUNaNiTTG1_RatXAjBiG9MHOil1Uiw&s",price:"60"
    },{
        id:"30",
        name:"Chicken 65",
        image:"https://th.bing.com/th/id/OIP.b8l1N4BGVRzs96nFp16KvAHaFj?w=202&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",price:"150"
    },
    {
        id:"31"
        ,name:"Samosa",
        image:"https://th.bing.com/th/id/OIP.Shmb2NJhwSnQsiK0F66yogHaHD?w=201&h=192&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3",
        price:"15"
    }
]
router.get('/', function(req, res, next) {
  res.status(200).json(good);
});

module.exports = router;
