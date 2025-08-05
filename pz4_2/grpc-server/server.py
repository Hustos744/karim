import grpc
from concurrent import futures
from generated import user_pb2_grpc, user_pb2
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import Base, User
from datetime import datetime

DATABASE_URL = "mysql+mysqlconnector://root:123qwe@localhost:3306/kursant_db"

engine = create_engine(DATABASE_URL)
Session = sessionmaker(bind=engine)
Base.metadata.create_all(engine)

class UserService(user_pb2_grpc.UserServiceServicer):

    def CreateUser(self, request, context):
        session = Session()
        created_at = datetime.strptime(request.created_at, "%Y-%m-%d %H:%M:%S")
        user = User(id=request.id, name=request.name, age=request.age,
                    military_rank=request.military_rank, created_at=created_at)
        session.add(user)
        session.commit()
        session.close()
        return request

    def GetUser(self, request, context):
        session = Session()
        user = session.query(User).filter_by(id=request.id).first()
        session.close()
        if not user:
            context.set_code(grpc.StatusCode.NOT_FOUND)
            context.set_details("User not found")
            return user_pb2.UserResponse()
        return user_pb2.UserResponse(
            id=user.id,
            name=user.name,
            age=user.age,
            military_rank=user.military_rank,
            created_at=user.created_at.strftime("%Y-%m-%d %H:%M:%S")
        )

    def UpdateUser(self, request, context):
        session = Session()
        user = session.query(User).filter_by(id=request.id).first()
        if user:
            user.name = request.name
            user.age = request.age
            user.military_rank = request.military_rank
            user.created_at = datetime.strptime(request.created_at, "%Y-%m-%d %H:%M:%S")
            session.commit()
        session.close()
        return request

    def DeleteUser(self, request, context):
        session = Session()
        user = session.query(User).filter_by(id=request.id).first()
        success = False
        if user:
            session.delete(user)
            session.commit()
            success = True
        session.close()
        return user_pb2.DeleteResponse(success=success)

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    user_pb2_grpc.add_UserServiceServicer_to_server(UserService(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    print("gRPC server is running on port 50051")
    server.wait_for_termination()

if __name__ == '__main__':
    serve()
