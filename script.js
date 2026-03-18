// ================================================================
// script.js - CET138 Portfolio
// Powers all interactive working examples across the portfolio
// ================================================================

document.addEventListener('DOMContentLoaded', function() {


    // ============================================================
    // JAVASCRIPT PAGE - Example 1: Text toggle demo
    // ============================================================
    var changeBtn = document.getElementById('changeTextBtn');
    var resetBtn  = document.getElementById('resetTextBtn');

    if (changeBtn) {
        changeBtn.addEventListener('click', function() {
            var demoText = document.getElementById('demo-text');
            if (demoText.innerHTML === "Success! The JavaScript code worked.") {
                demoText.innerHTML    = "This text will change when you click the button below.";
                demoText.style.color  = "black";
                demoText.style.fontWeight = "normal";
            } else {
                demoText.innerHTML    = "Success! The JavaScript code worked.";
                demoText.style.color  = "green";
                demoText.style.fontWeight = "bold";
            }
            console.log("Button clicked - text updated.");
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            var demoText = document.getElementById('demo-text');
            demoText.innerHTML    = "This text will change when you click the button below.";
            demoText.style.color  = "black";
            demoText.style.fontWeight = "normal";
        });
    }


    // ============================================================
    // JAVASCRIPT PAGE - Example 2: Live character counter
    // ============================================================
    var charInput = document.getElementById('char-input');
    var charNum   = document.getElementById('char-num');

    if (charInput && charNum) {
        charInput.addEventListener('input', function() {
            var count = charInput.value.length;
            charNum.textContent = count;
            if (count >= 45) {
                charNum.style.color = '#c62828'; // red - nearly full
            } else if (count >= 30) {
                charNum.style.color = '#e65100'; // orange - getting close
            } else {
                charNum.style.color = '#2e7d32'; // green - fine
            }
        });
    }


    // ============================================================
    // JAVASCRIPT PAGE - Example 3: Dynamic To-Do List
    // ============================================================
    var todoAddBtn = document.getElementById('todo-add');
    var todoInput  = document.getElementById('todo-input');
    var todoList   = document.getElementById('todo-list');
    var todoEmpty  = document.getElementById('todo-empty');

    if (todoAddBtn && todoInput && todoList) {

        todoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') { addTodoItem(); }
        });

        todoAddBtn.addEventListener('click', function() {
            addTodoItem();
        });

        function addTodoItem() {
            var text = todoInput.value.trim();
            if (text === '') return;

            if (todoEmpty) { todoEmpty.style.display = 'none'; }

            // Create a new list item element
            var li = document.createElement('li');
            li.style.cssText = 'padding:8px 12px; margin:5px 0; background:#e8f5e9; border:1px solid #c8e6c9; border-radius:4px; display:flex; justify-content:space-between; align-items:center; font-size:0.95rem;';

            var span = document.createElement('span');
            span.textContent = text;

            // Remove button for each task
            var removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.style.cssText = 'background:#c62828; color:white; border:none; border-radius:4px; padding:3px 10px; cursor:pointer; font-size:0.8rem;';
            removeBtn.addEventListener('click', function() {
                todoList.removeChild(li);
                if (todoList.children.length === 0 && todoEmpty) {
                    todoEmpty.style.display = 'block';
                }
            });

            li.appendChild(span);
            li.appendChild(removeBtn);
            todoList.appendChild(li);
            todoInput.value = '';
        }
    }


    // ============================================================
    // CSS PAGE - Live CSS property demonstrator
    // ============================================================
    var cssDemoBox  = document.getElementById('css-demo-box');
    var cssResetBtn = document.getElementById('css-reset-btn');
    var cssLabel    = document.getElementById('css-applied-label');
    var cssDemoBtns = document.querySelectorAll('.css-demo-btn');

    if (cssDemoBox) {
        var originalStyle = cssDemoBox.getAttribute('style') || '';

        cssDemoBtns.forEach(function(btn) {
            btn.addEventListener('click', function() {
                var prop  = btn.getAttribute('data-prop');
                var val   = btn.getAttribute('data-val');
                var label = btn.getAttribute('data-label');
                cssDemoBox.style[prop] = val;
                if (cssLabel) { cssLabel.textContent = 'Applied: ' + label; }
            });
        });

        if (cssResetBtn) {
            cssResetBtn.addEventListener('click', function() {
                cssDemoBox.setAttribute('style', originalStyle);
                if (cssLabel) { cssLabel.textContent = ''; }
            });
        }
    }


    // ============================================================
    // FULL STACK PAGE - Simulated backend data flow
    // ============================================================
    var fsSubmit   = document.getElementById('fs-submit');
    var fsUsername = document.getElementById('fs-username');
    var fsResponse = document.getElementById('fs-response');
    var fsRespText = document.getElementById('fs-response-text');

    if (fsSubmit && fsUsername) {
        fsSubmit.addEventListener('click', function() {
            var username = fsUsername.value.trim();
            if (username === '') {
                alert('Please enter a username first.');
                return;
            }
            var simulatedResponse = {
                status:  "200 OK",
                message: "User saved successfully",
                data: {
                    id:        Math.floor(Math.random() * 9000) + 1000,
                    username:  username,
                    createdAt: new Date().toISOString()
                }
            };
            if (fsResponse && fsRespText) {
                fsRespText.textContent = JSON.stringify(simulatedResponse, null, 4);
                fsResponse.style.display = 'block';
            }
            console.log("Simulated backend response:", simulatedResponse);
        });

        fsUsername.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') { fsSubmit.click(); }
        });
    }


    // ============================================================
    // JAVASCRIPT PAGE - Auto-scrolling image carousel
    // Images rotate automatically every 3 seconds using setInterval().
    // Arrow buttons allow manual navigation (prev/next).
    // Dot indicators update to show the active slide.
    // A play/pause button lets the user control the timer.
    // Demonstrates: setInterval, clearInterval, array indexing,
    // style manipulation, createElement, appendChild, addEventListener.
    // ============================================================
    var carousel = document.getElementById('js-carousel');

    if (carousel) {
        // Collect all slide images
        var slides   = document.querySelectorAll('.carousel-slide');
        var dotsBox  = document.getElementById('carousel-dots');
        var label    = document.getElementById('carousel-label');
        var prevBtn  = document.getElementById('carousel-prev');
        var nextBtn  = document.getElementById('carousel-next');
        var toggleBtn = document.getElementById('carousel-toggle');

        // Animal names shown on the label overlay
        var names = ['Dog', 'Cat', 'Lion', 'Cheetah', 'Panda'];

        var current  = 0;       // index of the currently visible slide
        var timer    = null;    // holds the setInterval reference
        var playing  = true;    // tracks play/pause state

        // ---- Build dot indicators dynamically ----
        var dots = [];
        slides.forEach(function(slide, i) {
            var dot = document.createElement('button');
            dot.style.cssText = 'width:10px;height:10px;border-radius:50%;border:none;cursor:pointer;padding:0;background:#ccc;transition:background 0.3s,transform 0.2s;';
            dot.setAttribute('aria-label', 'Go to slide ' + (i + 1));
            dot.addEventListener('click', function() {
                goTo(i);
                restartTimer(); // clicking a dot restarts the auto-timer
            });
            dotsBox.appendChild(dot);
            dots.push(dot);
        });

        // ---- Show a specific slide by index ----
        function goTo(index) {
            // Hide current slide
            slides[current].style.opacity = '0';
            dots[current].style.background = '#ccc';
            dots[current].style.transform = 'scale(1)';

            // Update index (wrap around at ends)
            current = (index + slides.length) % slides.length;

            // Show new slide
            slides[current].style.opacity = '1';
            dots[current].style.background = '#f59e0b';
            dots[current].style.transform = 'scale(1.3)';
            label.textContent = names[current];
        }

        // ---- Advance to the next slide ----
        function nextSlide() {
            goTo(current + 1);
        }

        // ---- Start the auto-scroll timer (every 3 seconds) ----
        function startTimer() {
            timer = setInterval(nextSlide, 3000);
        }

        // ---- Stop the auto-scroll timer ----
        function stopTimer() {
            clearInterval(timer);
            timer = null;
        }

        // ---- Restart timer (used after manual navigation) ----
        function restartTimer() {
            if (playing) {
                stopTimer();
                startTimer();
            }
        }

        // ---- Arrow button listeners ----
        prevBtn.addEventListener('click', function() {
            goTo(current - 1);
            restartTimer();
        });

        nextBtn.addEventListener('click', function() {
            goTo(current + 1);
            restartTimer();
        });

        // ---- Play / Pause toggle ----
        toggleBtn.addEventListener('click', function() {
            if (playing) {
                stopTimer();
                playing = false;
                toggleBtn.textContent = '▶ Play';
            } else {
                startTimer();
                playing = true;
                toggleBtn.textContent = '⏸ Pause';
            }
        });

        // ---- Pause on mouse hover, resume on leave ----
        carousel.addEventListener('mouseenter', function() {
            if (playing) { stopTimer(); }
        });
        carousel.addEventListener('mouseleave', function() {
            if (playing) { startTimer(); }
        });

        // ---- Initialise: show first slide and start the timer ----
        goTo(0);
        startTimer();
    }


}); // end DOMContentLoaded
