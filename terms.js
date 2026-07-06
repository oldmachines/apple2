/* ============================================================================
   Apple ][ Academy — glossary for the term palette (palette.js)
   The Apple II pages don't carry inline [data-tip] definitions, so the palette
   reads its term list from this curated glossary via window.OMP_TERMS. Terms
   cover the six lectures: the 6502, the memory map & soft switches, graphics &
   sound, Applesoft BASIC, and 6502 assembly.
   ============================================================================ */
window.OMP_TERMS = [
  { term: "6502", def: "The MOS Technology 8-bit CPU at the heart of the Apple II, running at about 1 MHz. Cheap, simple, and hugely influential." },
  { term: "accumulator (A)", def: "The 6502's primary 8-bit register. Almost all arithmetic and logic flows through it — you load a value in, operate, and store it back out." },
  { term: "X register", def: "One of the 6502's two 8-bit index registers, used to offset addresses in indexed addressing and as a handy loop counter." },
  { term: "Y register", def: "The 6502's other 8-bit index register, used for indexed and — via (zp),Y — indirect-indexed addressing." },
  { term: "program counter (PC)", def: "The 16-bit register holding the address of the next instruction to execute. A jump or branch simply rewrites it." },
  { term: "stack pointer (SP)", def: "An 8-bit register indexing the 6502's hardware stack, which always lives in page 1 ($0100–$01FF)." },
  { term: "status register (P)", def: "The 6502's flags byte: N V - B D I Z C — negative, overflow, break, decimal, interrupt-disable, zero and carry." },
  { term: "carry flag", def: "The status bit set when arithmetic overflows out of bit 7. It chains multi-byte math and is tested by branch instructions." },
  { term: "zero page", def: "The first 256 bytes of memory ($0000–$00FF). The 6502 reaches it with shorter, faster instructions, so it acts like a big pool of extra registers." },
  { term: "page", def: "A 256-byte, 256-aligned block of memory. 'Page 1' is $0100–$01FF. Crossing a page boundary can cost an instruction an extra clock cycle." },
  { term: "opcode", def: "The single byte that tells the 6502 which operation to perform. It's followed by zero, one or two operand bytes." },
  { term: "mnemonic", def: "The human-readable name of an instruction — LDA, STA, JMP — that an assembler translates into an opcode byte." },
  { term: "addressing mode", def: "How an instruction names its operand: immediate, zero page, absolute, indexed, indirect, and so on. The 6502 has 13 of them." },
  { term: "immediate mode", def: "An addressing mode where the operand byte is the literal value itself — e.g. LDA #$05 loads the number 5." },
  { term: "absolute mode", def: "An addressing mode that gives a full 16-bit address for the operand — e.g. LDA $0400 reads from address $0400." },
  { term: "indexed addressing", def: "An addressing mode that adds the X or Y register to a base address to compute the final one — the basis of loops over tables." },
  { term: "indirect indexed", def: "The 6502's (zp),Y mode: read a 16-bit pointer out of zero page, then add Y. It's the workhorse for walking through memory." },
  { term: "memory map", def: "The layout of the 64 KB address space — where RAM, ROM, the text and graphics screens, and the I/O soft switches all live." },
  { term: "memory-mapped I/O", def: "Talking to hardware by reading and writing ordinary memory addresses instead of using special I/O instructions. The Apple II does everything this way." },
  { term: "soft switch", def: "A magic address in the $C0xx range that flips a hardware setting — graphics vs text, which screen page, etc. — the instant you read or write it." },
  { term: "text page", def: "The block of memory ($0400–$07FF for page 1) whose bytes are the characters shown on the 40-column text screen." },
  { term: "screen interleave", def: "The Apple II's deliberately non-linear screen memory: consecutive rows are NOT consecutive in RAM. Woz traded a tidy layout for fewer chips." },
  { term: "hi-res graphics", def: "The Apple II's 280×192 high-resolution bitmap mode, stored from $2000 (page 1), with its own famously twisty memory layout." },
  { term: "lo-res graphics", def: "A 40×48 block-colour mode that shares its memory with the 40-column text screen." },
  { term: "page flipping", def: "Drawing to one screen page while displaying another, then swapping — double buffering for flicker-free animation." },
  { term: "character ROM", def: "The chip holding the dot pattern for every text character the Apple II can display on screen." },
  { term: "Applesoft BASIC", def: "The floating-point Microsoft BASIC built into the Apple II+ ROM — the language most users met first." },
  { term: "Integer BASIC", def: "Steve Wozniak's original hand-written BASIC for the Apple II — fast but integer-only. It predates Applesoft." },
  { term: "the Monitor", def: "The built-in ROM program for examining and changing memory, entering machine code, and running it — reachable with CALL -151." },
  { term: "PEEK", def: "An Applesoft function that reads and returns the byte stored at a given memory address." },
  { term: "POKE", def: "An Applesoft statement that writes a byte to a memory address — how BASIC programs poke at hardware and graphics." },
  { term: "CALL", def: "An Applesoft statement that jumps to a machine-language routine at a given address, then returns to BASIC." },
  { term: "token", def: "Applesoft stores each keyword (PRINT, GOTO…) as a single 'token' byte rather than its letters, saving memory and speeding up parsing." },
  { term: "assembler", def: "A tool that translates human-readable mnemonics and labels into the raw opcode bytes the 6502 actually executes." },
  { term: "label", def: "A name in assembly source that stands in for an address, so you never hand-calculate jump targets or data locations." },
  { term: "cycle", def: "One tick of the roughly 1.023 MHz clock. Every 6502 instruction takes a fixed, small number of cycles." },
  { term: "65C02", def: "The CMOS successor to the 6502, used in the Apple IIc and enhanced IIe, adding instructions, addressing modes and fixing a few quirks." },
  { term: "bank switching", def: "Mapping different chunks of memory into the same address range to reach more than 64 KB — used by the language card and the IIe's auxiliary memory." },
  { term: "language card", def: "A 16 KB RAM expansion that banks over the ROM area, letting the Apple II+ load a different language or DOS into what looks like ROM space." }
];
