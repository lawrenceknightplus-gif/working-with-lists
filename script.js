function addListitem(type, item, lists){
    let listType = document.getElementById(type).value
    let listItem = document.getElementById(item).value
    let ulList = document.getElementById(lists[0])
    let olList = document.getElementById(lists[1])

    if(listType == "ul"){
        createListEl(listItem, ulList)
    }

    if(listType == "ol"){
        createListEl(listItem, olList)
    }

}

function createListEl(content, list){
    const li = document.createElement("li")
    li.textContent = content

    list.appendChild(li)

}