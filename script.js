const student = {
    name: "Ibrahim ",
    age:22,
    course:"Web Development",

    greet: function() {
        console.log("Hello, mera naam " + this.name + "hai.");
    }
};

   console.log(student.name);
   console.log(student['course']);
   student.greet();


   const product = {
    title: "wireless",
    price: 1500,
    instock: true,
    discountpercentage: 10,


    calculateDiscount: function() {
        const discountAmount = (this.price * this.discountpercentage) / 100;
        return this.price - discountAmount;
    }
}

   console.log(product.title);
   console.log(product['price']);

   const finalprice = product.calculateDiscount();
   console.log("Discount ke baad qemat: " + finalprice);