// Sample Flutter / Dart Mobile Model (Dummy Demo App)
class UserModel {
  final int id;
  final String email;
  final double balance;

  UserModel({required this.id, required this.email, required this.balance});

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'],
      email: json['email'],
      balance: json['balance'],
    );
  }
}

Future<void> fetchUser(dynamic dio) async {
  await dio.get('/api/v1/user');
}
