#!/usr/bin/env python3
"""
Script para probar el módulo accounts-receivable completo
"""
import requests
import json
from datetime import datetime, timedelta

# Configuración
BASE_URL = "http://localhost:8080/api"
LOGIN_URL = f"{BASE_URL}/auth/login"
ACCOUNTS_URL = f"{BASE_URL}/accountReceivable"

def get_token():
    """Obtener token de autenticación"""
    login_data = {"username": "admin", "password": "admin123"}
    response = requests.post(LOGIN_URL, json=login_data)
    return response.json()["data"]["jwt"]

def test_accounts_receivable():
    """Probar funcionalidades de accounts-receivable"""
    token = get_token()
    headers = {"Authorization": f"Bearer {token}"}
    
    print("🧪 Probando módulo accounts-receivable...")
    
    # 1. Obtener lista inicial (debe estar vacía)
    print("\n1️⃣ Obteniendo lista inicial...")
    response = requests.get(ACCOUNTS_URL, headers=headers)
    data = response.json()
    print(f"   Status: {response.status_code}")
    print(f"   Total registros: {data['data']['totalElements']}")
    
    # 2. Crear cuenta por cobrar de prueba
    print("\n2️⃣ Creando cuenta por cobrar de prueba...")
    account_data = {
        "concept": "Prueba cuenta por cobrar - API",
        "totalAmount": 200000.00,
        "paidAmount": 0.00,
        "dueDate": (datetime.now() + timedelta(days=30)).strftime("%Y-%m-%d"),
        "home": {"id": 1},
        "parameter": {"id": 4}  # Administración
    }
    
    response = requests.post(ACCOUNTS_URL, json=account_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 201:
        created_account = response.json()["data"]
        account_id = created_account["id"]
        print(f"   ✅ Cuenta creada con ID: {account_id}")
        print(f"   Concepto: {created_account['concept']}")
        print(f"   Monto: ${created_account['totalAmount']:,.2f}")
    else:
        print(f"   ❌ Error: {response.text}")
        return
    
    # 3. Obtener cuenta por ID
    print(f"\n3️⃣ Obteniendo cuenta por ID {account_id}...")
    response = requests.get(f"{ACCOUNTS_URL}/{account_id}", headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        account = response.json()["data"]
        print(f"   ✅ Concepto: {account['concept']}")
        print(f"   Vivienda: {account['home']['number']}")
        print(f"   Parámetro: {account['parameter']['concept']}")
    
    # 4. Actualizar cuenta (simular pago parcial)
    print(f"\n4️⃣ Actualizando cuenta (pago parcial)...")
    update_data = account_data.copy()
    update_data["paidAmount"] = 100000.00  # Pago parcial
    
    response = requests.put(f"{ACCOUNTS_URL}/{account_id}", json=update_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        updated_account = response.json()["data"]
        balance = updated_account["totalAmount"] - updated_account["paidAmount"]
        print(f"   ✅ Pago registrado")
        print(f"   Total: ${updated_account['totalAmount']:,.2f}")
        print(f"   Pagado: ${updated_account['paidAmount']:,.2f}")
        print(f"   Saldo: ${balance:,.2f}")
    
    # 5. Probar generación de deudas mensuales
    print(f"\n5️⃣ Probando generación de deudas mensuales...")
    monthly_debt_data = {"date": datetime.now().strftime("%Y-%m-%d")}
    
    response = requests.post(f"{ACCOUNTS_URL}/generate-monthly-debt", json=monthly_debt_data, headers=headers)
    print(f"   Status: {response.status_code}")
    if response.status_code == 200:
        print(f"   ✅ Deudas mensuales generadas")
    else:
        print(f"   ⚠️ Respuesta: {response.text}")
    
    # 6. Verificar lista final
    print(f"\n6️⃣ Verificando lista final...")
    response = requests.get(ACCOUNTS_URL, headers=headers)
    data = response.json()
    print(f"   Status: {response.status_code}")
    print(f"   Total registros: {data['data']['totalElements']}")
    
    for account in data['data']['content']:
        balance = account['totalAmount'] - (account['paidAmount'] or 0)
        status = "Pagado" if balance <= 0 else "Parcial" if account['paidAmount'] > 0 else "Pendiente"
        print(f"   📋 ID {account['id']}: {account['concept']} - ${balance:,.2f} ({status})")
    
    print(f"\n✅ Pruebas completadas exitosamente!")

if __name__ == "__main__":
    try:
        test_accounts_receivable()
    except Exception as e:
        print(f"❌ Error en las pruebas: {e}")