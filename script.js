let total=0;
function showSection(id){
    document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}
function addToCart(name,price,rating=0){
    let table=document.getElementById("cartItems");
    let row=table.insertRow();
    row.insertCell(0).innerHTML=name;
    row.insertCell(1).innerHTML="₹"+price;
    total+=price;
    document.getElementById("total").innerText=total;
}
function registerUser(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let mobile=document.getElementById("mobile").value;
    let feedback=document.getElementById("feedback").value;
    if(!name||!email||!mobile||!feedback){ alert("Fill all fields"); return; }
    let table=document.getElementById("userTable");
    let row=table.insertRow();
    row.insertCell(0).innerHTML=name;
    row.insertCell(1).innerHTML=email;
    row.insertCell(2).innerHTML=mobile;
    row.insertCell(3).innerHTML=feedback;
    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("mobile").value="";
    document.getElementById("feedback").value="";
    showSection('records');
}
let products=[
    {name:"Men T-Shirt",price:799,category:"men",img:"https://www.jockey.in/cdn/shop/files/UM51_Main.webp?v=1762237666&format=webp&width=420"},
    {name:"Men Shirt",price:599,category:"men",img:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcS0PfWIpWCrSh_Z4n2kvxDNJ4g_cKUTV9zvv1imSH_hIjyGV2NgbF4MOUL7Vzz5CSU-huDLCgFo5HfaHC9ls1QSTqVL2AOIPFne8n8mY8z63EwxjjBy1q_euQ"},
    {name:"Men Shirt",price:1009,category:"men",img:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTlTCvArirufjS1GX1DfKypbA70ROp5fnC8cVam20GRa3O-mhwNwSdGATUStGnsfeuGH_Rf1PQJaVmlq8ltJaMFLPsRECGGhS9OIRG_kzL3-5NEdD878nQI"},
    {name:"Men Shirt",price:599,category:"men",img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQ_n60aB3M1Sn6Hr_PkMV0DZtW_lE-fBushcdhTAGw-3-8ofiiBQnxWaj4QxwGCyoEjEIggVlHc1GTBHZPpdjVJs9_Hg011WeEXVvnKzDTPevNQ68aoP2wc"},
    {name:"Men Shirt",price:1009,category:"men",img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQA9pXsVui7fSDMldZBSd8LZ0jFjF21968RL9AqLOluhbO4MGcZMFD4gezKYJFOnMJTPUu5I6RekKl7w1gMzP9Vs47Rcik4cPrmM_JQDHqvA6_f4Y6vhvW2SA"},
    {name:"Men Shirt",price:999,category:"men",img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSw4J9Vokn1C4Nul9tzY5MUy32nUSKIQbs7rVCbv_Kd2zWmVJvodHisPdNtAbZtWJcKIqmqvOnIUzUfl1o2DXSgMS17EKXVto1KwTRpE3GUerH5Q8VDXNOz"},
    {name:"Men Shirt",price:899,category:"men",img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSqehA2QHDLC2czqwQ_TGxTWfrvg2IkuDA9-_tJ3EHwhx_I06HOB4xcFdY0rjCaTonkQwgN5mhY4NPgfjAYY7Frl9hFCs3oXlFjWNyptEo7ZJEvencrjqaK"},
    {name:"Men Shirt",price:999,category:"men",img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR3GNvgH8t35QFWGACWq3ldhHqP33Km-tT3nah4vviGwaaas4kutlOX3yHd6NqeO5Nl384QpRh6ZlNzgN5BYSeVzOGio28827Se8CsPw_qFYSS_VwwJQL535A"},
    {name:"Men Jeans",price:1299,category:"men",img:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRJ0DRcEmIo84wgUmIbC79T1_gZoNSQSuHAhOEMmX-9qEb_w4fE6OdBqCv6J82xZSGbPVJ9NvIKdPf1be7-vcAMsa_tushTE4Sdfl1MWStd&usqp=CAc"},
    {name:"Men Shirt",price:899,category:"men",img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSTbi6kuJJqPcAw7iCOE0XdFabwKJ503i9GYm3T6vDUWLrFSyaqEeENkVm_UbfhomVFJlv-HBNOJh_SA8Kizpi3QzcrZuAkrbFZbGsZlZfSNgO1IucFiK0oWw"},
    {name:"Men Kurtas",price:2799,category:"men",img:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcShMIr0OZTr_oHgftAlYlWasa5vVKnLbiymuoo07MM_Qd2dhvQOgmceZN3UWp8-ZXs4CoepFn1T72X6_VagJ-g5ii2YVoDl1ivksGteDAZwlNU39pH95GX8QQ&usqp=CAc"},
    {name:"Men Formaldress",price:599,category:"men",img:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSDOgtqy82fpm2gv7PmvrHnPtoYxbtEwVxn-y26ZiaqUgYfMd2ycnD6Irs6zE1K-gznfh64bkncdbzY7qY2X371539DsOHF6247Rd94oyvx-lLzV0zmfVpgvt8&usqp=CAc"},
    {name:"Women Dress",price:4069,category:"women",img:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRtwoCGaaND7J7EvXNcCGzliuoO-O_zqO9eeiK8TXMCMb-4zx9plOk_P2vlqf5CQy9m-VkeOlwoEiA6dq4Mtv-lcytDIuH77hsQWu2EtXcd46BUnxVa0qlI&usqp=CAc"},
    {name:"Women Dress",price:3499,category:"women",img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRhAnNWVr5_pEKlS4pkR2NpZ6HrnN2FbBBnTJKfYMgEYSwx03ErCOXaNlGMZYvBS8BeuJI1b_TPlou3ncyD01aIs8yqxE2hbpzvrTl45hIkEktajRJk9EB3bg&usqp=CAc"},
    {name:"Women Dress",price:2499,category:"women",img:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT6Zi8vS5haQeIeNfh8bxAeigyLBkHwITTU6CKr1v8KKao9TJYzsP2iQuTSTdUbZD_l7H0B9JAgV19DZFlx24YjblyHSs2dXexrt_4NZbPL6O7B9H1naU9QIQ&usqp=CAc"},
    {name:"Women Dress",price:8799,category:"women",img:"https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQk2_uU-NWiIKC8e0jiu7Q3bSpe4Si7JTdQphaeaHHQZcJmNCFh7qNgI9PkTAOespI3wOtfcsU_vDPn_nz9Mbm13yaGKcawlDEbWDq1qCT3jblvLhn3F3Wldg"},
    {name:"Women Dress",price:699,category:"women",img:"https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR0mhp1fqdKgu-kNCApSJYtfpg-SORCqc7OiX8CDNdezg5Fex2kwrJi-FTo7IATFemuIB_5EE5TCauaU0gj3q_1IRS4_Pun76cpo_iB9SSZ"},
    {name:"Women Dress",price:2999,category:"women",img:"https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSmJzv-g6iFV1BEO4r02zTKb9GCexP6NvwZ8e8X0eW4hgD-RJbukEUdWBDkl9lPY7hW7cCtKG6-cTfjqzvDt43A-nEbfC1R6B4jlD9pPmmn1kAL4lI4hpcQ-Q"},
    {name:"Women Dress",price:4599,category:"women",img:"https://th.bing.com/th/id/OIP.qwmPPubb-cuCCREvJH964AHaJv?w=186&h=245&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Women Dress",price:2799,category:"women",img:"https://th.bing.com/th/id/OIP.LI79uw9HRqccjtpkjB3sIgHaLH?w=186&h=279&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Women Dress",price:2499,category:"women",img:"https://th.bing.com/th/id/OIP.E_fAjQ92Hm4XoXHOZ4PxfwHaJ2?w=186&h=248&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Women Dress",price:1470,category:"women",img:"https://th.bing.com/th/id/OIP.M_DpKwDaB5XYqRvLWVtPZwHaI_?w=186&h=226&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Women Dress",price:1432,category:"women",img:"https://th.bing.com/th/id/OIP.wTrWqVc8-GUtVTMkdEmD7wHaJQ?w=186&h=233&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:599,category:"kids",img:"https://th.bing.com/th?id=OPAC.Td2UmGGzKcB%2fpw474C474&w=220&h=210&c=17&o=5&pid=21.1"},
    {name:"Kids Wear",price:1599,category:"kids",img:"https://th.bing.com/th/id/OIP.m6lnkAUby4n5RkG6Tu0VswHaHa?w=221&h=220&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:2361,category:"kids",img:"https://th.bing.com/th/id/OIP.irNNaj7JxcHd9-Em_b-idQHaHa?w=186&h=186&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:579,category:"kids",img:"https://th.bing.com/th/id/OIP.Vp8BzBhW0KxZBosJjcc6MwHaHa?w=202&h=202&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:789,category:"kids",img:"https://th.bing.com/th/id/OIP.To6-AACkDY9_9u4rujpXjwAAAA?w=187&h=188&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:232,category:"kids",img:"https://th.bing.com/th/id/OIP.RuuuzQJ2jI00BVB-GKrNtwHaHa?w=193&h=194&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:429,category:"kids",img:"https://th.bing.com/th/id/OIP.HhOq_UtiJ-hSYcbDRXVOgwHaHa?w=216&h=216&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:679,category:"kids",img:"https://th.bing.com/th/id/OIP.tBaOCMgEScf6OrNg6zfHRgHaJ4?w=154&h=205&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:500,category:"kids",img:"https://th.bing.com/th/id/OIP.CRMOIpYgK0GXTovuiB-dvAHaHa?w=210&h=210&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:469,category:"kids",img:"https://th.bing.com/th/id/OIP.dZ9b6UU1wwC9g0zwIyVUHgHaJO?w=161&h=200&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:879,category:"kids",img:"https://th.bing.com/th/id/OIP.f9OLN1x8rc-VHUdo9iTkggHaNK?w=112&h=180&c=7&r=0&o=7&pid=1.7&rm=3"},
    {name:"Kids Wear",price:299,category:"kids",img:"https://th.bing.com/th/id/OIP.QDlUqOtp5Dyznaye6FJoOwHaLG?w=140&h=211&c=7&r=0&o=7&pid=1.7&rm=3"},
    
];
function renderProducts(){
    ["menBox","womenBox","kidsBox"].forEach(id=>{
        let container=document.getElementById(id);
        if(container) container.innerHTML="";
    });
    products.forEach((p,index)=>{
        let container=document.getElementById(p.category+"Box");
        if(!container) return;
        let div=document.createElement("div");
        div.className="card";
        div.innerHTML=`
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <h3>${p.price}</h3>
        <button onclick="addToCart('${p.name}',${p.price})">Add to Cart</button>
        `;
        container.appendChild(div);
        updateStars(index);
    });
}
function setRating(index,rating){
    products[index].rating=rating;
    updateStars(index);
}
function updateStars(index){
    let container=document.getElementById(products[index].category+"Box");
    let card=container.children[index % container.children.length];
    let stars=card.querySelectorAll(".stars span");
    stars.forEach((s,i)=> s.className = i<products[index].rating ? "selected" : "");
}
function filterProducts(){
    let category=document.getElementById("filterCategory").value;
    products.forEach(p=>{
        p.show=(category==="all" || p.category===category);
    });
    renderFiltered();
}
function renderFiltered(){
    ["menBox","womenBox","kidsBox"].forEach(id=>{
        let container=document.getElementById(id);
        container.innerHTML="";
    });
}
renderProducts();