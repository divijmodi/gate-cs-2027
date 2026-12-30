# Completeness: Compiler Design, second half

The four chapters were written new, with the points of COMPLETE.md built in (exam section, one summary block, dictionary content/glossary/compiler2.json with 71 terms).

- compiler-icg: IR forms, tree and DAG, 3AC, quadruples and triples, array addresses, basic blocks, flow graph, backpatching, short SSA note. Leaders, addresses, DAG node counts and the backpatching trace computed by script.
- compiler-local-opt: named optimisations, CSE rules, DAG building, value numbering, available expressions. DAGs and all GEN/KILL/IN/OUT sets computed by script.
- compiler-constprop: folding and propagation, lattice, meet, loops, monotone and distributive, MOP and MFP. All traces computed by script.
- compiler-dataflow: liveness by statement and block, loop iteration, registers, reaching definitions, table of four analyses. All rounds computed by script.

Sources for claims: see verify_compiler2.md. The diagrams were looked at as rendered pictures.
