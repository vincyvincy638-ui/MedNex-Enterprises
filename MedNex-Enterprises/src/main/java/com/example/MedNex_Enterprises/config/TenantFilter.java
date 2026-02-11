package com.example.MedNex_Enterprises.config;

@Component
public class TenantFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String tenant = request.getHeader("X-Tenant");

        if (tenant != null) {
            TenantContext.setTenant(tenant);
        }

        filterChain.doFilter(request, response);
        TenantContext.clear();
    }
}
