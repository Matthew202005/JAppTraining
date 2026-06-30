import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // Mock data structured to match your Japanese-English definitions
  const users = [
    { user_id: 'US_001', name: 'Tanaka Taro', department: 'Sales' },
    { user_id: 'US_002', name: 'Sato Hanako', department: 'Engineering' }
  ];

  return NextResponse.json({
    // Using the key 'study_user_list' as your frontend expects
    study_user_list: users.map(user => ({
      user_id: user.user_id,
      name: user.name,
      department: user.department
    }))
  });
}