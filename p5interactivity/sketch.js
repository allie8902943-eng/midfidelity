



//TOP SETUP START

let topimg;
let item = {
  x: -20,
  y: 110,
  w: 450,
  h: 290,
  active: false,

 display: function () {

   if (this.active){
   image(topimg, mouseX - (this.w/2),mouseY - (this.h/2),this.w,this.h);
    }
    else {
  
  image(topimg, this.x,this.y,this.w,this.h);
    }
    
    
  },

activate:function (mX, mY) {

if (mY > this.y && mY < this.y + this.h && mX > this.x && mX <this.x + this.w)
    {
    item.active = true;
   }
else {
  item.active = false;
} 
}
};

//TOP SETUP END


//SHOES SETUP START
let shoes;
let item3 = {
  x: -60,
  y: 420,
  w: 450,
  h: 300,
  active: false,

  display: function() {
    if (this.active){
      image(shoes, mouseX - (this.w/2), mouseY - (this.h/2), this.w, this.h);
    }
    else {
      image(shoes, this.x, this.y, this.w, this.h);
    }
  },

  activate: function(mX, mY) {
    if (mY > this.y && mY < this.y + this.h && mX > this.x && mX < this.x + this.w) {
      item3.active = true;
    }
    else {
      item3.active = false;
    }
  }
};
//SHOES SETUP END


//SKIRT SETUP START
let skirtimg;
let item2 = {
  x:240,
  y:340,
w: 550,
h: 400,
active:false,
  
  display: function()  {
    if (this.active){
      image(skirtimg,mouseX - (this.w/2),mouseY - (this.h/2),this.w,this.h);
    }
    else {
  
    image(skirtimg,this.x,this.y,this.w,this.h);
    }
  },

 activate:function(mX,mY){
  if (mY > this.y && mY < this.y + this.h && mX > this.x && mX <this.x + this.w)
    {
    item2.active = true;
   }
  else {

     item2.active = false;
   }
  }
};
//SKIRT SETUP END

//HAT SETUP START

let beret;
let item4 = {
  x: 290,
  y: 15,
  w: 360,
  h: 250,
  active: false,

  display: function() {
    if (this.active) {
      image(beret, mouseX - (this.w/2), mouseY - (this.h/2), this.w, this.h);
    }
    else {
      image(beret, this.x, this.y, this.w, this.h);
    }
  },

  activate: function(mX, mY) {
    if (mY > this.y && mY < this.y + this.h && mX > this.x && mX < this.x + this.w) {
      item4.active = true;
    }
    else {
      item4.active = false;
    }
  }
};
//HAT SETUP END







function preload () {

  //background
   backimg = loadImage("images/back.png");
   tut = loadImage("images/tutorial.png");



   //clothes 
  topimg = loadImage("images/top.png");
  skirtimg = loadImage("images/skirt.png");
  beret = loadImage("images/hat.png");
  shoes = loadImage("images/boots.png");
}



//SET UP START
function setup() {
  createCanvas(1200, 800);

  //background

  image(backimg, 0, 0, 800, 600);

}
//SET UP END 


function draw() {

  
  background(backimg);
 


    item3.display();
   item2.display();
 item.display();
  item4.display();


}

function mousePressed() {
  item.activate(mouseX, mouseY);
  item2.activate(mouseX, mouseY);
  item3.activate(mouseX, mouseY);
  item4.activate(mouseX, mouseY);
}

function mouseReleased() {
  if (item.active) {
    item.x = mouseX - item.w/2;
    item.y = mouseY - item.h/2;
    item.active = false;
  }


  if (item2.active) {
    item2.x = mouseX - item2.w/2;
    item2.y = mouseY - item2.h/2;
    item2.active = false;
  }

  if (item3.active) {
    item3.x = mouseX - item3.w/2;
    item3.y = mouseY - item3.h/2;
    item3.active = false;
  }

  if (item4.active) {
    item4.x = mouseX - item4.w/2;
    item4.y = mouseY - item4.h/2;
    item4.active = false;
  }

}
