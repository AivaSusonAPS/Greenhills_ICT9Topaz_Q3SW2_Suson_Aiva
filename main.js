//Computing for 20% discount
function compute_product() {
    let budget = Number(document.getElementById('budget').value);
    let total = budget * 0.20;

    document.getElementById('output').innerHTML = 'You are eligible for ' + total + 'Php' + ' discount!' + ' Recommended Brands: Acer, Asus, Lenovo';
}