from rest_framework import serializers
from .models import ChitFund, ChitMember, ChitTransaction

class ChitMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChitMember
        fields = '__all__'

class ChitTransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChitTransaction
        fields = '__all__'

class ChitFundSerializer(serializers.ModelSerializer):
    class Meta:
        model = ChitFund
        fields = '__all__'
