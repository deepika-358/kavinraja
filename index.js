// Initialize Lucide Icons
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // Custom Cursor tracking
    const cursorDot = document.getElementById('cursorDot');
    const cursorRing = document.getElementById('cursorRing');
    
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    
    // Check if device supports fine pointer (mouse)
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    
    if (isFinePointer && cursorDot && cursorRing) {
        // Track mouse position
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Instantly place the dot
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });
        
        // Eased/Interpolated ring follower (creates smooth lag effect)
        const updateRing = () => {
            const ease = 0.16; // Lerp factor
            ringX += (mouseX - ringX) * ease;
            ringY += (mouseY - ringY) * ease;
            
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
            
            requestAnimationFrame(updateRing);
        };
        updateRing();
        
        // Handle Mousedown (Click / Zoom in) and Mouseup (Zoom out) cursor states
        window.addEventListener('mousedown', () => {
            cursorRing.classList.add('cursor-click');
            cursorDot.classList.add('cursor-click');
        });
        
        window.addEventListener('mouseup', () => {
            cursorRing.classList.remove('cursor-click');
            cursorDot.classList.remove('cursor-click');
        });
        
        // Handle Hover states over interactive elements
        const addHoverListeners = () => {
            const hoverTargets = document.querySelectorAll('a, button, input, textarea, .interactive-card, .photo-frame-container, .terminal-btn, .logo, .skill-badge, .btn-copy');
            
            hoverTargets.forEach(target => {
                // Prevent duplicate listeners
                target.removeEventListener('mouseenter', onMouseEnter);
                target.removeEventListener('mouseleave', onMouseLeave);
                
                target.addEventListener('mouseenter', onMouseEnter);
                target.addEventListener('mouseleave', onMouseLeave);
            });
        };
        
        const onMouseEnter = () => {
            cursorRing.classList.add('cursor-hover');
            cursorDot.classList.add('cursor-hover');
        };
        
        const onMouseLeave = () => {
            cursorRing.classList.remove('cursor-hover');
            cursorDot.classList.remove('cursor-hover');
        };
        
        addHoverListeners();
        
        // Re-apply hover listeners when new elements might appear or update
        const observer = new MutationObserver(addHoverListeners);
        observer.observe(document.body, { childList: true, subtree: true });
    }
    
    // Sparkle Ripple wave highlight on cursor click
    window.addEventListener('click', (e) => {
        // Create ripple element
        const ripple = document.createElement('div');
        ripple.classList.add('click-ripple');
        document.body.appendChild(ripple);
        
        // Position at click coordinate
        ripple.style.left = `${e.pageX}px`;
        ripple.style.top = `${e.pageY}px`;
        
        // Remove after animation completes
        setTimeout(() => {
            ripple.remove();
        }, 500);
    });

    // Zoom-in / Zoom-out Photo Modal trigger
    const profileFrame = document.getElementById('profileFrame');
    const photoModal = document.getElementById('photoModal');
    const modalClose = document.getElementById('modalClose');
    
    if (profileFrame && photoModal && modalClose) {
        // Zoom in when photo is clicked
        profileFrame.addEventListener('click', (e) => {
            e.stopPropagation();
            photoModal.classList.add('active');
            
            // Add a small vibration highlight effect
            profileFrame.style.transform = 'scale(0.95)';
            setTimeout(() => {
                profileFrame.style.transform = '';
            }, 150);
        });
        
        // Zoom out when clicking close or anywhere on modal background
        const closeModal = () => {
            photoModal.classList.remove('active');
        };
        
        modalClose.addEventListener('click', closeModal);
        photoModal.addEventListener('click', closeModal);
    }
    
    // Header Scroll shrink state
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const highlightNav = () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };
    window.addEventListener('scroll', highlightNav);
    
    // Functional mock actions on project audit/verify clicks
    const projectButtons = document.querySelectorAll('.btn-project-click');
    projectButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const card = btn.closest('.project-card');
            const title = card.querySelector('.project-title').textContent;
            
            // Change button content to simulate "auditing"
            const originalText = btn.innerHTML;
            btn.innerHTML = `<i data-lucide="refresh-cw" class="animate-spin"></i><span>Auditing...</span>`;
            if (typeof lucide !== 'undefined') lucide.createIcons();
            
            // Trigger visual glow alert
            card.style.borderColor = 'var(--accent-green)';
            card.style.boxShadow = '0 0 25px rgba(0, 255, 102, 0.2)';
            
            setTimeout(() => {
                btn.innerHTML = `<i data-lucide="shield-check"></i><span>Secured!</span>`;
                btn.classList.remove('btn-outline');
                btn.classList.add('btn-primary');
                btn.style.backgroundColor = 'var(--accent-green)';
                btn.style.borderColor = 'var(--accent-green)';
                if (typeof lucide !== 'undefined') lucide.createIcons();
                
                setTimeout(() => {
                    // Reset styling
                    card.style.borderColor = '';
                    card.style.boxShadow = '';
                    btn.innerHTML = originalText;
                    btn.classList.add('btn-outline');
                    btn.classList.remove('btn-primary');
                    btn.style.backgroundColor = '';
                    btn.style.borderColor = '';
                    if (typeof lucide !== 'undefined') lucide.createIcons();
                }, 3000);
                
            }, 1200);
        });
    });

    // Zoom-in / Zoom-out Skill Modal trigger
    const skillModal = document.getElementById('skillModal');
    const skillModalClose = document.getElementById('skillModalClose');
    const inspectSkillName = document.getElementById('inspectSkillName');
    const inspectSkillDesc = document.getElementById('inspectSkillDesc');
    const skillBadges = document.querySelectorAll('.skill-badge');
    
    if (skillModal && skillModalClose && inspectSkillName && inspectSkillDesc) {
        skillBadges.forEach(badge => {
            badge.addEventListener('click', (e) => {
                e.stopPropagation();
                const skillName = badge.getAttribute('data-skill');
                const skillDesc = badge.getAttribute('data-desc');
                
                inspectSkillName.textContent = skillName;
                inspectSkillDesc.textContent = skillDesc;
                
                skillModal.classList.add('active');
            });
        });
        
        const closeSkillModal = () => {
            skillModal.classList.remove('active');
        };
        
        skillModalClose.addEventListener('click', closeSkillModal);
        skillModal.addEventListener('click', closeSkillModal);
    }

    // Copy to clipboard buttons logic
    const copyButtons = document.querySelectorAll('.btn-copy');
    copyButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const textToCopy = btn.getAttribute('data-copy');
            if (navigator.clipboard) {
                navigator.clipboard.writeText(textToCopy).then(() => {
                    // Update state to copied
                    btn.classList.add('copied');
                    btn.innerHTML = `<i data-lucide="check"></i>`;
                    if (typeof lucide !== 'undefined') lucide.createIcons();
                    
                    // Reset after 2 seconds
                    setTimeout(() => {
                        btn.classList.remove('copied');
                        btn.innerHTML = `<i data-lucide="copy"></i>`;
                        if (typeof lucide !== 'undefined') lucide.createIcons();
                    }, 2000);
                }).catch(err => {
                    console.error('Could not copy text: ', err);
                });
            }
        });
    });
});
