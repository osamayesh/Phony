import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: 
  './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  isMobileMenuOpen = false;
  isScrolled = false;

  constructor(private router: Router) {
    // Listen to scroll events for sticky header effects
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled = window.scrollY > 10;
      });
    }
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    
    // Prevent body scroll when mobile menu is open
    if (typeof document !== 'undefined') {
      if (this.isMobileMenuOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    }
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
    
    // Restore body scroll
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'auto';
    }
  }

  // Navigate to cart page
  goToCart(): void {
    this.router.navigate(['/cart']);
    this.closeMobileMenu();
  }

  // Search functionality (placeholder)
  onSearch(searchTerm: string): void {
    if (searchTerm.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: searchTerm } });
    }
  }

  // Get cart items count (placeholder - replace with actual cart service)
  getCartItemsCount(): number {
    // This should be connected to your cart service
    return 3; // Mock data
  }

  // Check if user is logged in (placeholder)
  isLoggedIn(): boolean {
    // This should be connected to your auth service
    return false; // Mock data
  }

  // Logout functionality (placeholder)
  logout(): void {
    // Implement logout logic here
    this.router.navigate(['/']);
    this.closeMobileMenu();
  }

  // Handle logo click
  goHome(): void {
    this.router.navigate(['/']);
    this.closeMobileMenu();
  }

  // Handle outside click to close mobile menu
  onOutsideClick(event: Event): void {
    const target = event.target as HTMLElement;
    const mobileMenuButton = document.querySelector('[data-mobile-menu-button]');
    const mobileMenu = document.querySelector('[data-mobile-menu]');
    
    if (this.isMobileMenuOpen && 
        !mobileMenuButton?.contains(target) && 
        !mobileMenu?.contains(target)) {
      this.closeMobileMenu();
    }
  }
}