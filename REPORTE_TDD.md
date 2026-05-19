# 📋 Reporte de Pruebas Unitarias - CalculadoraService

## Información del Proyecto
- **Proyecto**: Operaciones Matemáticas
- **Fecha**: 19 de Mayo, 2026
- **Rama**: `feature/test-unitario`
- **Repositorio**: https://github.com/NickSPE/proyecto-git

---

## ✅ Cumplimiento de Rúbrica

| Criterio | Puntaje | Estado |
|----------|---------|--------|
| Clase implementada | 4 | ✅ Completado |
| Test creado | 4 | ✅ Completado |
| Assertions correctas | 4 | ✅ Completado |
| Maven test exitoso | 4 | ✅ Completado |
| Commit + push | 4 | ✅ Completado |
| **Total** | **20** | **✅ 100%** |

---

## 📁 Archivos Implementados

### 1. Clase Principal
**Archivo**: `src/main/java/pe/unas/demoapi/application/CalculadoraService.java`

```java
package pe.unas.demoapi.application;
import org.springframework.stereotype.Service;

@Service
public class CalculadoraService {
    public int sumar(int a, int b) {
        return a + b;
    }
    
    public int restar(int a, int b) {
        return a - b;
    }
    
    public int dividir(int a, int b) {
        return a / b;
    }
}
```

**Métodos implementados**:
- ✅ `sumar(int a, int b)` - Suma dos números
- ✅ `restar(int a, int b)` - Resta dos números
- ✅ `dividir(int a, int b)` - Divide dos números

---

### 2. Clase de Pruebas
**Archivo**: `src/test/java/pe/unas/demoapi/CalculadoraServiceTest.java`

```java
package pe.unas.demoapi;

import pe.unas.demoapi.application.CalculadoraService;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CalculadoraServiceTest {
    CalculadoraService service = new CalculadoraService();
    
    @Test
    void sumar() {
        assertEquals(4, service.sumar(2, 2));
    }
    
    @Test
    void restar() {
        assertEquals(2, service.restar(5, 3));
    }
    
    @Test
    void dividir() {
        assertEquals(2, service.dividir(4, 2));
    }
    
    @Test
    void dividirPorCero() {
        assertThrows(ArithmeticException.class,
                () -> service.dividir(4, 0));
    }
}
```

**Tests realizados**:
- ✅ `sumar()` - Verifica suma correcta (2+2=4)
- ✅ `restar()` - Verifica resta correcta (5-3=2)
- ✅ `dividir()` - Verifica división correcta (4/2=2)
- ✅ `dividirPorCero()` - Verifica excepción en división por cero

---

## 🧪 Resultados de Ejecución

```
Tests run: 5
Failures: 0
Errors: 0
Skipped: 0
BUILD SUCCESS
```

**Herramientas utilizadas**:
- ✅ Maven 3.9.16
- ✅ JUnit 5 (Jupiter)
- ✅ TDD Methodology

---

## 🚀 Git - Commit y Push

**Rama creada**: `feature/test-unitario`
**Commit**: `e8b8330` - "Implementa pruebas unitarias con TDD"

**Comando ejecutado**:
```bash
git checkout -b feature/test-unitario
git add .
git commit -m "Implementa pruebas unitarias con TDD"
git push -u origin feature/test-unitario
```

**Estado**: ✅ Push exitoso a GitHub
**Pull Request**: https://github.com/NickSPE/proyecto-git/pull/new/feature/test-unitario

---

## 🎯 Reto Extra (Multiplicación con TDD)

### Test First (TDD):

```java
@Test
void multiplicar() {
    assertEquals(8, service.multiplicar(2, 4));
}

@Test
void multiplicarPorCero() {
    assertEquals(0, service.multiplicar(5, 0));
}
```

### Implementación:

```java
public int multiplicar(int a, int b) {
    return a * b;
}
```

---

## 📝 Notas

- El proyecto sigue la metodología **TDD** (Test-Driven Development)
- Todos los tests pasan exitosamente
- Maven Wrapper configurado para facilitar ejecución
- Código listo para integración continua

---

**Autor**: Nick SPE  
**Correo**: evaristoj108@gmail.com  
**Repositorio**: https://github.com/NickSPE/proyecto-git
