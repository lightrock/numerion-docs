#!/usr/bin/env python3
"""Comparison of selected Numerion physics-singularities examples.
Tested with Python 3.12.16, SymPy 1.14.0, mpmath 1.3.0.
No Numerion installation needed to reproduce the SymPy side.
"""
import sys
from itertools import product

import mpmath as mp
import sympy as s
from sympy.combinatorics import Permutation
from sympy.diffgeom import (
    Manifold, Patch, CoordSystem, TensorProduct, metric_to_Riemann_components
)

print("Python", sys.version.split()[0], "SymPy", s.__version__, "mpmath", mp.__version__)

# 1. Ordinary algebra, domain retention and singular analytic germs.
e, p, r, v, w, x, t, m, c = s.symbols("e p r v w x t m c", real=True)
print("mass-shell roots:", s.solve(e**2 - p**2*c**2 - m**2*c**4, e))
print("real square root:", s.sqrt(e**2))
expr = (e**2 - 4*p**2)/(e - 2*p)
print("cancellation raw/simplified at (e,p)=(2,1):",
      expr.subs({e: 2, p: 1}), s.simplify(expr).subs({e: 2, p: 1}))

Y = s.Function("Y")(t)
print("algebraic solve:", s.solve(Y**2 - 4*t**2, Y))
print("direct dsolve:", s.dsolve(Y**2 - 4*t**2, Y, ics={Y.subs(t, 0): 0}))
print("differentiated dsolve:",
      s.dsolve(Y*s.diff(Y,t)-4*t, Y, ics={Y.subs(t,0): 0}))
print("analytic germ residuals:", [s.expand(y*y-4*t*t) for y in [-2*t, 2*t]])

# 2. Schwarzschild coordinate singularities.
f = 1-2/r
old = -f*(v-w/f)**2+w**2/f
new = -f*v**2+2*v*w
at_horizon = {r: 2, v: 1, w: 1}
print("old chart raw/simplified, independently supplied regular chart:",
      old.subs(at_horizon), s.simplify(old).subs(at_horizon), new.subs(at_horizon))
print("chart equality residual off the excluded points:", s.simplify(old-new))
print("reciprocal at r=0:", (1/f).subs(r,0))
print("null slopes:", s.solve(f**2*v**2-1,v))
print("leading terms at horizon (f, 1/f), at center (K for m=1):",
      f.subs(r,x+2).as_leading_term(x),
      (1/f).subs(r,x+2).as_leading_term(x), (48/x**6).as_leading_term(x))

# 3. Full 4D Riemann tensor and contraction from the supplied ingoing metric.
M = Manifold("M", 4)
P = Patch("P", M)
co = CoordSystem("EF", P, s.symbols("v r theta phi", real=True))
V,R,T,Ph = co.base_scalars()
dv,dr,dt,dp = co.base_oneforms()
tp = TensorProduct
metric = (-(1-2*m/R)*tp(dv,dv)+tp(dv,dr)+tp(dr,dv)
          +R**2*tp(dt,dt)+R**2*s.sin(T)**2*tp(dp,dp))
upper = metric_to_Riemann_components(metric)
n = range(4)
Ric = s.Matrix(4,4,lambda b,d: s.simplify(sum(upper[a,b,a,d] for a in n)))
g = s.Matrix([[-1+2*m/R,1,0,0],[1,0,0,0],
              [0,0,R**2,0],[0,0,0,R**2*s.sin(T)**2]])
gi = g.inv().applyfunc(s.simplify)
lower = {(a,b,c,d):s.simplify(sum(g[a,k]*upper[k,b,c,d] for k in n))
         for a,b,c,d in product(n,repeat=4)}
lower = {idx:val for idx,val in lower.items() if val != 0}
K = s.simplify(sum(A*B*gi[a,e]*gi[b,f]*gi[c,h]*gi[d,i]
                   for (a,b,c,d),A in lower.items()
                   for (e,f,h,i),B in lower.items()
                   if gi[a,e]!=0 and gi[b,f]!=0 and gi[c,h]!=0 and gi[d,i]!=0))
print("Ricci:", Ric)
print("metric determinant:", s.simplify(g.det()))
print("K:", K)
print("K horizon/center (m=1):", K.subs({R:2,m:1}), K.subs({R:0,m:1}))

# 4. Algebraic turning points.
print("momentum roots with multiplicities:",
      [s.roots(eq,p) for eq in (p**2-4,p**2,p**2+4)])
print("simple branch point:", s.solve([p*p-x,2*p],(x,p)))
print("simple loop endpoint sheet:",
      s.unpolarify(s.sqrt(s.exp_polar(2*s.pi*s.I))))

# 5–6. Same two polygonal loops as the Numerion double-barrier examples.
z = s.Symbol("z")
Q = s.Rational
I = s.I
P = Q(1,4) - (z*z-1)**2
loops = [
    [1,Q(3,4)+I/4,Q(1,2),Q(3,4)-I/4,1],
    [1,Q(5,4)-I/4,Q(3,2),Q(5,4)+I/4,1],
]
roots = s.solve(P,z)
print("quartic roots:", roots)
assert len(roots)==4 and all(root.is_real for root in roots)
assert all(s.simplify(s.diff(P,z).subs(z,root))!=0 for root in roots)
mp.mp.dps = 40
exact_windings = []
for j,L in enumerate(loops,1):
    # Exact independent check for these particular diamond paths.
    # They cross the real axis only at the two endpoints, and all roots are real.
    lo,hi = sorted([L[0],L[2]])
    assert all(root!=lo and root!=hi for root in roots)
    assert len(L)==5 and L[0]==L[-1] and s.im(L[1])!=0 and s.im(L[3])!=0
    assert s.re(L[1])==s.re(L[3])==(lo+hi)/2
    assert s.im(L[1])==-s.im(L[3])==(hi-lo)/2 or s.im(L[3])==-s.im(L[1])==(hi-lo)/2
    # Positive shoelace area establishes counterclockwise orientation.
    twice_area = s.simplify(sum(s.re(a)*s.im(b)-s.im(a)*s.re(b)
                               for a,b in zip(L,L[1:])))
    assert twice_area>0
    inside = [root for root in roots if lo<root<hi]
    exact_windings.append(len(inside))
    symbolic_total = s.S(0)
    numeric_total = 0
    for a,b in zip(L,L[1:]):
        integrand = s.cancel((b-a)*(s.diff(P,z)/P).subs(z,a+t*(b-a)))
        exact_segment = s.integrate(integrand,(t,0,1))
        numeric_segment = mp.quad(s.lambdify(t,integrand,"mpmath"),[0,1])
        symbolic_total += exact_segment
        numeric_total += numeric_segment
        print("loop",j,"segment",s.N(exact_segment,12),
              "quadrature",mp.nstr(numeric_segment,12))
    print("loop",j,"interior roots:",inside,"exact winding:",len(inside))
    print("loop",j,"symbolic winding:",s.simplify(symbolic_total/(2*s.pi*I)))
    print("loop",j,"40-digit quadrature winding:",mp.nstr(numeric_total/(2*mp.pi*1j),30))
    assert abs(numeric_total/(2*mp.pi*1j)-len(inside)) < mp.mpf("1e-35")
    assert len(inside)==1

# Custom reduction from the exact winding to each permutation.
generators = [Permutation([1,0])**(k%2) for k in exact_windings]
a,b = generators
print("generator permutations:",list(a),list(b))
print("commutator:",list(a*b*a**-1*b**-1))

# Hereditary repetition: never materialize the tower.
H = s.Pow(2,s.Pow(2,s.Pow(2,16,evaluate=False),evaluate=False),evaluate=False)
parity = s.Mod(s.Add(H,1,evaluate=False),2)
print("tower parity:",s.Mod(H,2),"; odd repetition parity:",parity)
print("reduced permutation:",list(a**int(parity)))
