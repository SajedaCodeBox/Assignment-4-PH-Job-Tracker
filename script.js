let interviewList = []
let rejectedList = []
let currentStatus = 'all'

// id for counting in the top section
let total = document.getElementById('total')
let interviewCount = document.getElementById('interviewCount')
let rejectedCount = document.getElementById('rejectedCount')
let emptyState = document.getElementById('emptyState')

const allcardsection = document.getElementById('allcards')
const mainContainer = document.querySelector('main')

// id for toggleing
const allfilterBtn = document.getElementById('all_filter_button')
const interviewfilterBtn = document.getElementById('interview_filter_button')
const rejectedfilterBtn = document.getElementById('rejected_filter_button')


const jobsCount = document.getElementById('jobsCount');
const jobscountCalculate = document.getElementById('jobscountCalculate')
const jobcountParent =document.getElementById('jobcountParent')

// function for counting the length
function calculateCount() {
    total.innerText = allcardsection.children.length
    interviewCount.innerText = interviewList.length
    rejectedCount.innerText = rejectedList.length
}
calculateCount()

function toggleStyle(id) {
    allfilterBtn.classList.remove('bg-primary', 'text-white')
    interviewfilterBtn.classList.remove('bg-primary', 'text-white')
    rejectedfilterBtn.classList.remove('bg-primary', 'text-white')

    allfilterBtn.classList.add('bg-white', 'text-black')
    interviewfilterBtn.classList.add('bg-white', 'text-black')
    rejectedfilterBtn.classList.add('bg-white', 'text-black')
    

    //    console.log (id);

    const selected = document.getElementById(id)
    currentStatus = id
    // console.log(selected);

    selected.classList.remove('bg-white', 'text-black')
    selected.classList.add('bg-primary', 'text-white')

    if (id == 'interview_filter_button') {
         
        allcards.classList.add('hidden')
        filterSection.classList.remove('hidden')
        
        if (filterSection.children.length < 1) {
            emptyState.classList.remove('hidden')
        }
        
        renderInterview()
    } else if (id == 'all_filter_button') {
        allcards.classList.remove('hidden')
        filterSection.classList.add('hidden')
        emptyState.classList.add('hidden')
            
    } else if (id == 'rejected_filter_button') {
        allcards.classList.add('hidden')
        filterSection.classList.remove('hidden')
        if (filterSection.children.length < 1) {
            emptyState.classList.remove('hidden')
        }
        renderRejected()
    }
}

mainContainer.addEventListener('click', function (event) {
    // console.log(event.target.classList.contains('interviewBtn'));

    if (event.target.classList.contains('interviewBtn')) {
        const parentNode = event.target.parentNode.parentNode
        const heading = parentNode.querySelector('.heading').innerText
        const status1 = parentNode.querySelector('.status1').innerText
        const status2 = parentNode.querySelector('.status2').innerText
        const notApplied = parentNode.querySelector('.notApplied').innerText
        const status3 = parentNode.querySelector('.status3').innerText
        parentNode.querySelector('.notApplied').innerText = 'INTERVIEW'

        const cardInfo = {
            heading,
            status1,
            status2,
            notApplied: 'INTERVIEW',
            status3,
        }

        const mobileExist = interviewList.find(
            (item) => item.heading == cardInfo.heading,
        )

        if (!mobileExist) {
            interviewList.push(cardInfo)
        }
        rejectedList = rejectedList.filter(
            (item) => item.heading != cardInfo.heading,
        )
        if ((currentStatus = 'rejected_filter_button')) {
            renderRejected()
        }

        calculateCount()
        // console.log(interviewList);
    } else if (event.target.classList.contains('rejectedBtn')) {
        const parentNode = event.target.parentNode.parentNode
        const heading = parentNode.querySelector('.heading').innerText
        const status1 = parentNode.querySelector('.status1').innerText
        const status2 = parentNode.querySelector('.status2').innerText
        const notApplied = parentNode.querySelector('.notApplied').innerText
        const status3 = parentNode.querySelector('.status3').innerText
        parentNode.querySelector('.notApplied').innerText = 'REJECTED'

        const cardInfo = {
            heading,
            status1,
            status2,
            notApplied: 'REJECTED',
            status3,
        }

        const mobileExist = rejectedList.find(
            (item) => item.heading == cardInfo.heading,
        )

        if (!mobileExist) {
            rejectedList.push(cardInfo)
        }
        interviewList = interviewList.filter(
            (item) => item.heading != cardInfo.heading,
        )
        if (currentStatus == 'interview_filter_button') {
            renderInterview()
        }
        calculateCount()
    }
})

function renderInterview() {
    filterSection.innerHTML = ''
    if (interviewList.length === 0) {
        filterSection.classList.add('hidden');
        
        jobsCount.innerText = 0;
        
        return
    } 
    else {
        filterSection.classList.remove('hidden')
        emptyState.classList.add('hidden')
        
         jobscountCalculate.innerText = interviewList.length;
        jobsCount.innerText = 8;
        //  jobcountParent.classList.remove(hidden);
       
    }

    for (let interview of interviewList) {
        let div = document.createElement('div')
        div.className = 'flex justify-between bg-white p-6  rounded-2xl'
        div.innerHTML = `
         <div class="space-y-4" >
                 <!-- part-1 -->
                <div>
                    <p class=" heading text-xl font-bold">${ interview.heading }</p>
                    <p class=" status1 text-gray-500">${ interview.status1 }</p>
                </div>

                <!-- part-2 -->
                <p class=" status2 text-gray-500">${ interview.status2 }</p>


                <!-- part-3 -->
                 <div>
                <button class=" notApplied btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl h-10 bg-gray-200 text-[14px]">${ interview.notApplied }</button>
                <p class=" status3 text-gray-700">${ interview.status3 }</p>
                </div>

                <!-- part-4 -->
                <div>
                    <button class="interviewBtn btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl h-12 bg-transparent border-green-600  text-[14px] text-green-600">INTERVIEW</button>
                    <button class="rejectedBtn btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl h-12 bg-transparent border-red-600 text-[14px] text-red-600 ">REJECTED</button>
                </div>
                </div>
            <!-- mainpart-2 -->
            <div class="border border-gray-400 rounded-[50%] w-10 h-10 p-2">
                <img src="./images/Trash.png" alt="" class="w-6 h-6 ">
            </div>

        `
        filterSection.appendChild(div)
    }
}

function renderRejected() {
    filterSection.innerHTML = ''
    if (rejectedList.length === 0) {
        filterSection.classList.add('hidden')
        jobsCount.innerText = 0;
        return
    }
    else {
        filterSection.classList.remove('hidden');
        emptyState.classList.add('hidden');
         jobscountCalculate.innerText = rejectedList.length;
        jobsCount.innerText = 8;
    }

    for (let rejected of rejectedList) {
        let div = document.createElement('div')
        div.className = 'flex justify-between bg-white p-6  rounded-2xl'
        div.innerHTML = `
         <div class="space-y-4" >
                 <!-- part-1 -->
                <div>
                    <p class=" heading text-xl font-bold">${ rejected.heading }</p>
                    <p class=" status1 text-gray-500">${ rejected.status1 }</p>
                </div>

                <!-- part-2 -->
                <p class=" status2 text-gray-500">${ rejected.status2 }</p>


                <!-- part-3 -->
                 <div>
                <button class=" notApplied btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl h-10 bg-gray-200 text-[14px]">${ rejected.notApplied }</button>
                <p class=" status3 text-gray-700">${ rejected.status3 }</p>
                </div>

                <!-- part-4 -->
                <div>
                    <button class="interviewBtn btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl h-12 bg-transparent border-green-600  text-[14px] text-green-600">INTERVIEW</button>
                    <button class="rejectedBtn btn btn-xs sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl h-12 bg-transparent border-red-600 text-[14px] text-red-600 ">REJECTED</button>
                </div>
                </div>
            <!-- mainpart-2 -->
            <div class="border border-gray-400 rounded-[50%] w-10 h-10 p-2">
                <img src="./images/Trash.png" alt="" class="w-6 h-6 ">
            </div>
        `
        filterSection.appendChild(div)
    }
}

trash.addEventListener('click', function (event) {
    const clickElement = event.target.parentNode.parentNode
    clickElement.classList.add('hidden')
})

trash2.addEventListener('click', function (event) {
    const clickElement = event.target.parentNode.parentNode
    clickElement.classList.add('hidden')
})
trash3.addEventListener('click', function (event) {
    const clickElement = event.target.parentNode.parentNode
    clickElement.classList.add('hidden')
})
trash4.addEventListener('click', function (event) {
    const clickElement = event.target.parentNode.parentNode
    clickElement.classList.add('hidden')
})
trash5.addEventListener('click', function (event) {
    const clickElement = event.target.parentNode.parentNode
    clickElement.classList.add('hidden')
})
trash6.addEventListener('click', function (event) {
    const clickElement = event.target.parentNode.parentNode
    clickElement.classList.add('hidden')
})
trash7.addEventListener('click', function (event) {
    const clickElement = event.target.parentNode.parentNode
    clickElement.classList.add('hidden')
})
trash8.addEventListener('click', function (event) {
    const clickElement = event.target.parentNode.parentNode
    clickElement.classList.add('hidden')
})